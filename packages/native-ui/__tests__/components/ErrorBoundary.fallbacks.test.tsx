import { ErrorBoundary, withErrorBoundary } from '../../src/components/ErrorBoundary';
import { NativeUIProvider } from '../../src/theme';
import { withDev } from '../shared/withDev';
import { fireEvent, render, renderWithTheme, screen } from '../test-utils';

const failure = new Error('Profile failed to load');

/** React may render a failing child more than once, so the test decides when it recovers. */
function createFlakyChild() {
  const health = { failing: true };

  function FlakyChild() {
    if (health.failing) {
      throw failure;
    }

    return <span>Profile</span>;
  }

  return {
    FlakyChild,
    recover: () => {
      health.failing = false;
    },
  };
}

function AlwaysThrows(): never {
  throw failure;
}

function RetryFallback({ error, reset }: { error: Error; reset: () => void }) {
  return <button onClick={reset}>{`Retry after: ${error.message}`}</button>;
}

describe('ErrorBoundary fallbacks', () => {
  let errorSpy: jest.SpyInstance;
  beforeEach(() => {
    errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
  });
  afterEach(() => {
    errorSpy.mockRestore();
  });

  describe('GIVEN both a static fallback and a renderFallback', () => {
    describe('WHEN a child throws', () => {
      it('THEN the static fallback wins and renderFallback is not called', () => {
        const renderFallback = jest.fn(() => <span>Rendered fallback</span>);

        renderWithTheme(
          <ErrorBoundary fallback={<span>Static fallback</span>} renderFallback={renderFallback}>
            <AlwaysThrows />
          </ErrorBoundary>,
        );

        expect(screen.getByText('Static fallback')).toBeInTheDocument();
        expect(renderFallback).not.toHaveBeenCalled();
      });
    });
  });

  describe('GIVEN a renderFallback and a child that fails only once', () => {
    describe('WHEN the child throws and the user presses the fallback retry', () => {
      it('THEN the fallback sees the error and its reset re-renders the child', () => {
        const { FlakyChild, recover } = createFlakyChild();
        renderWithTheme(
          <ErrorBoundary
            renderFallback={(error, reset) => <RetryFallback error={error} reset={reset} />}
          >
            <FlakyChild />
          </ErrorBoundary>,
        );
        const retry = screen.getByRole('button', { name: 'Retry after: Profile failed to load' });

        recover();
        fireEvent.click(retry);

        expect(screen.getByText('Profile')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an onError reporter', () => {
    describe('WHEN a child throws', () => {
      it('THEN the reporter receives the error and the component stack', () => {
        const onError = jest.fn();

        renderWithTheme(
          <ErrorBoundary onError={onError}>
            <AlwaysThrows />
          </ErrorBoundary>,
        );

        expect(onError).toHaveBeenCalledWith(
          failure,
          expect.objectContaining({ componentStack: expect.stringContaining('ErrorBoundary') }),
        );
      });
    });
  });

  describe('GIVEN an onError reporter that itself throws', () => {
    describe('WHEN a child throws', () => {
      it('THEN the boundary still shows its default fallback', () => {
        const onError = jest.fn(() => {
          throw new Error('reporter offline');
        });

        renderWithTheme(
          <ErrorBoundary onError={onError} fallbackMessage="Could not load the profile.">
            <AlwaysThrows />
          </ErrorBoundary>,
        );

        expect(onError).toHaveBeenCalledTimes(1);
        expect(screen.getByText('Could not load the profile.')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN the default fallback with a custom retry label', () => {
    describe('WHEN the user presses retry after a one-off failure', () => {
      it('THEN the child renders again', () => {
        const { FlakyChild, recover } = createFlakyChild();
        renderWithTheme(
          <ErrorBoundary retryLabel="Reload profile">
            <FlakyChild />
          </ErrorBoundary>,
        );

        recover();
        fireEvent.click(screen.getByRole('button', { name: 'Reload profile' }));

        expect(screen.getByText('Profile')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN the default fallback with `fallbackIcon={null}`', () => {
    describe('WHEN a child throws', () => {
      it('THEN the message shows without the default alert icon', () => {
        renderWithTheme(
          <ErrorBoundary fallbackIcon={null} fallbackMessage="Something broke.">
            <AlwaysThrows />
          </ErrorBoundary>,
        );

        expect(screen.getByText('Something broke.')).toBeInTheDocument();
        expect(screen.queryByTestId('error-boundary-icon')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a component with a displayName wrapped without options', () => {
    describe('WHEN the wrapped component throws', () => {
      it('THEN the default fallback shows and the HOC name uses the displayName', () => {
        function Inner(): never {
          throw failure;
        }

        Inner.displayName = 'ProfileCard';
        const Wrapped = withErrorBoundary(Inner);

        renderWithTheme(<Wrapped />);

        expect(Wrapped.displayName).toBe('withErrorBoundary(ProfileCard)');
        expect(screen.getByTestId('error-boundary-icon')).toBeInTheDocument();
      });
    });
  });

  describe('GIVEN an onError reporter that fails itself', () => {
    describe('WHEN a child throws in a development build', () => {
      it('THEN the fallback still shows and a warning names the reporter error', () => {
        const warn = jest.spyOn(console, 'warn').mockImplementation(() => {});
        const onError = () => {
          throw new Error('reporter offline');
        };

        withDev(() => {
          renderWithTheme(
            <ErrorBoundary onError={onError} fallback={<span>Static fallback</span>}>
              <AlwaysThrows />
            </ErrorBoundary>,
          );
        });

        expect(screen.getByText('Static fallback')).toBeInTheDocument();
        expect(warn).toHaveBeenCalledWith(expect.stringContaining('reporter offline'));
        warn.mockRestore();
      });
    });
  });

  describe('GIVEN a child that throws something other than an Error', () => {
    describe.each([[null], [undefined], ['offline']])('WHEN it throws %p', (thrown) => {
      it('THEN the fallback and the reporter both receive an Error', () => {
        const onError = jest.fn();
        const ThrowsValue = (): never => {
          throw thrown;
        };

        renderWithTheme(
          <ErrorBoundary
            onError={onError}
            renderFallback={(error, reset) => <RetryFallback error={error} reset={reset} />}
          >
            <ThrowsValue />
          </ErrorBoundary>,
        );

        expect(screen.getByText(`Retry after: ${String(thrown)}`)).toBeInTheDocument();
        expect(onError).toHaveBeenCalledWith(new Error(String(thrown)), expect.anything());
      });
    });
  });

  describe('GIVEN a healthy child', () => {
    describe('WHEN the same update changes resetKeys and makes the child throw', () => {
      it('THEN the error is reported once and the fallback stays', () => {
        const onError = jest.fn();
        const profile = (userId: number) => (
          <NativeUIProvider config={{ colorMode: 'light' }}>
            <ErrorBoundary
              resetKeys={[userId]}
              onError={onError}
              fallback={<span>Static fallback</span>}
            >
              {userId === 1 ? <span>Profile</span> : <AlwaysThrows />}
            </ErrorBoundary>
          </NativeUIProvider>
        );
        const { rerender } = render(profile(1));

        rerender(profile(2));

        expect(screen.getByText('Static fallback')).toBeInTheDocument();
        expect(onError).toHaveBeenCalledTimes(1);
      });
    });
  });
});
