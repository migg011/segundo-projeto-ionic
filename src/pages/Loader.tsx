import { IonContent, IonPage, IonSpinner } from '@ionic/react';
import './Loader.css';

const Loader: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="loader-container">
          <h1>App 2</h1>
          <p>Carregando...</p>
          <IonSpinner name="crescent" />
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Loader;
