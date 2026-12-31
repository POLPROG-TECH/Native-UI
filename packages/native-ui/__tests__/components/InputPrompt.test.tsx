import { useState } from 'react';
import { Platform, Alert } from 'react-native';
import { act, fireEvent, screen } from '@testing-library/react';

import { InputPrompt } from '../../src/components/InputPrompt';
import { renderWithTheme } from '../test-utils';

function setPlatform(os: 'ios' | 'android') {
  jest.replaceProperty(Platform, 'OS', os);
}

const TOGGLE = 'Toggle';

function ReopenablePrompt({ onSubmit }: { onSubmit: (value: string) => void }) {
  const [visible, setVisible] = useState(true);

  return (
    <>
      <button onClick={() => setVisible(!visible)}>{TOGGLE}</button>
      <InputPrompt
        visible={visible}
        title="Rename"
        submitLabel="Save"
        onSubmit={onSubmit}
        onCancel={() => {}}
      />
    </>
  );
}

describe('InputPrompt', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  describe('GIVEN the Android platform and a hidden prompt', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN the title is not present in the DOM', () => {
        setPlatform('android');

        renderWithTheme(
          <InputPrompt visible={false} title="Rename" onSubmit={() => {}} onCancel={() => {}} />,
        );

        expect(screen.queryByText('Rename')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN a visible prompt on Android with a title + message', () => {
    describe('WHEN the component is rendered', () => {
      it('THEN it asks the question and offers the two answers', () => {
        setPlatform('android');

        renderWithTheme(
          <InputPrompt
            visible
            title="Rename"
            message="Enter a new value."
            onSubmit={() => {}}
            onCancel={() => {}}
          />,
        );

        const answers = screen.getAllByRole('button').map((button) => button.textContent);

        expect(screen.getByRole('header')).toHaveTextContent('Rename');
        expect(screen.getByText('Enter a new value.')).toBeInTheDocument();
        expect(screen.getByRole('textbox')).toHaveAccessibleName('Enter a new value.');
        expect(answers).toEqual(['Cancel', 'OK']);
      });
    });
  });

  describe('GIVEN a visible prompt on Android with an onCancel spy', () => {
    describe('WHEN the Cancel button is clicked', () => {
      it('THEN onCancel is called once', () => {
        setPlatform('android');
        const onCancel = jest.fn();

        renderWithTheme(
          <InputPrompt visible title="Rename" onSubmit={() => {}} onCancel={onCancel} />,
        );
        fireEvent.click(screen.getByRole('button', { name: 'Cancel' }));

        expect(onCancel).toHaveBeenCalledTimes(1);
      });
    });
  });

  describe('GIVEN a visible prompt on Android with an onSubmit spy', () => {
    describe('WHEN the user types into the field and confirms', () => {
      it('THEN onSubmit receives exactly the entered value', () => {
        setPlatform('android');
        const onSubmit = jest.fn();

        renderWithTheme(
          <InputPrompt visible title="Rename" onSubmit={onSubmit} onCancel={() => {}} />,
        );
        const input = screen.getByRole('textbox');
        fireEvent.change(input, { target: { value: 'hello' } });
        fireEvent.click(screen.getByRole('button', { name: 'OK' }));

        expect(onSubmit).toHaveBeenCalledWith('hello');
      });
    });
  });

  describe('GIVEN the iOS platform with `Alert.prompt` spied', () => {
    describe('WHEN a visible prompt mounts', () => {
      it('THEN Alert.prompt is called and no custom modal title is rendered', () => {
        setPlatform('ios');
        const alertSpy = jest.spyOn(Alert, 'prompt').mockImplementation(() => {});

        act(() => {
          renderWithTheme(
            <InputPrompt visible title="iOS Title" onSubmit={() => {}} onCancel={() => {}} />,
          );
        });

        expect(alertSpy).toHaveBeenCalledTimes(1);
        expect(screen.queryByText('iOS Title')).not.toBeInTheDocument();
      });
    });
  });

  describe('GIVEN text typed into the Android prompt', () => {
    describe('WHEN the app hides the prompt on its own and opens it again', () => {
      it('THEN the field starts empty', () => {
        setPlatform('android');
        renderWithTheme(<ReopenablePrompt onSubmit={() => {}} />);
        fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Draft' } });

        fireEvent.click(screen.getByText(TOGGLE));
        fireEvent.click(screen.getByText(TOGGLE));

        expect(screen.getByRole('textbox')).toHaveValue('');
      });
    });

    describe('WHEN the submit action is tapped twice before the prompt closes', () => {
      it('THEN the text is submitted once', () => {
        setPlatform('android');
        const onSubmit = jest.fn();
        renderWithTheme(<ReopenablePrompt onSubmit={onSubmit} />);
        fireEvent.change(screen.getByRole('textbox'), { target: { value: 'Draft' } });
        const submit = screen.getByRole('button', { name: 'Save' });

        fireEvent.click(submit);
        fireEvent.click(submit);

        expect(onSubmit).toHaveBeenCalledTimes(1);
        expect(onSubmit).toHaveBeenCalledWith('Draft');
      });
    });
  });
});
