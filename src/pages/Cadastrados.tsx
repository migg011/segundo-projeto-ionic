import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import { getRegistrations } from '../data/registrationStorage';
import './Cadastrados.css';

const Cadastrados: React.FC = () => {
  const registrations = getRegistrations();

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonMenuButton slot="start" />
          <IonTitle>Cadastrados</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="cadastrados-container">
          {registrations.length === 0 ? (
            <p className="cadastrados-empty">Nenhum cadastro encontrado.</p>
          ) : (
            registrations.map((registration, index) => (
              <IonCard key={`${registration.email}-${index}`} className="cadastrados-card">
                <IonCardHeader>
                  <IonCardTitle>{registration.name}</IonCardTitle>
                </IonCardHeader>
                <IonCardContent>
                  <p>
                    <strong>E-mail:</strong> {registration.email}
                  </p>
                  <p>
                    <strong>Telefone:</strong> {registration.phone}
                  </p>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Cadastrados;
