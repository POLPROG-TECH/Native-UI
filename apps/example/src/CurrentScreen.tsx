import { ExampleListScreen } from './examples/ExampleListScreen';
import { ExampleScreen } from './examples/ExampleScreen';
import { GalleryScreen } from './GalleryScreen';
import { SCREEN, type Route } from './routes';

interface CurrentScreenProps {
  route: Route;
  onGo: (route: Route) => void;
}

export function CurrentScreen({ route, onGo }: CurrentScreenProps) {
  const goToGallery = () => onGo({ screen: SCREEN.gallery });
  const goToList = () => onGo({ screen: SCREEN.exampleList });

  switch (route.screen) {
    case SCREEN.product:
      return <route.product.Screen onBack={goToGallery} />;
    case SCREEN.exampleList:
      return (
        <ExampleListScreen
          onBack={goToGallery}
          onOpen={(group) => onGo({ screen: SCREEN.example, group })}
        />
      );
    case SCREEN.example:
      return <ExampleScreen key={route.group.name} group={route.group} onBack={goToList} />;
    case SCREEN.gallery:
      return (
        <GalleryScreen
          onOpenProduct={(product) => onGo({ screen: SCREEN.product, product })}
          onOpenExamples={goToList}
        />
      );
  }
}
