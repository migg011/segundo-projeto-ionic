import {
  IonAlert,
  IonButton,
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
  useIonViewWillEnter,
} from '@ionic/react';
import { useState } from 'react';
import { getRegistrations, removeRegistration, type Registration } from '../data/registrationStorage';
import './Cadastrados.css';

const Cadastrados: React.FC = () => {
  const [registrations, setRegistrations] = useState<Registration[]>(() => getRegistrations());
  const [pendingRemoval, setPendingRemoval] = useState<number | null>(null);

  useIonViewWillEnter(() => {
    setRegistrations(getRegistrations());
  });

  const confirmRemoval = () => {
    if (pendingRemoval === null) {
      return;
    }

    removeRegistration(pendingRemoval);
    setRegistrations(getRegistrations());
    setPendingRemoval(null);
  };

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
                  <div className="cadastrados-actions">
                    <IonButton size="small" fill="clear" routerLink={`/register?edit=${index}`}>
                      Atualizar
                    </IonButton>
                    <IonButton size="small" fill="clear" color="danger" onClick={() => setPendingRemoval(index)}>
                      Remover
                    </IonButton>
                  </div>
                </IonCardContent>
              </IonCard>
            ))
          )}
        </div>

        <IonAlert
          isOpen={pendingRemoval !== null}
          header="Remover cadastro"
          message={
            pendingRemoval !== null
              ? `Deseja remover ${registrations[pendingRemoval]?.name ?? 'este cadastro'}?`
              : ''
          }
          buttons={[
            { text: 'Cancelar', role: 'cancel', handler: () => setPendingRemoval(null) },
            { text: 'Remover', role: 'destructive', handler: confirmRemoval },
          ]}
          onDidDismiss={() => setPendingRemoval(null)}
        />
      </IonContent>
    </IonPage>
  );
};

export default Cadastrados;
