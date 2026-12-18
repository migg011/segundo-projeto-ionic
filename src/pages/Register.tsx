import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonHeader,
  IonInput,
  IonItem,
  IonList,
  IonMenuButton,
  IonPage,
  IonTitle,
  IonToolbar,
} from '@ionic/react';
import './Register.css';

const Register: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonMenuButton slot="start" />
          <IonTitle>Register</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen>
        <div className="register-container">
          <IonCard className="register-card">
            <IonCardHeader>
              <IonCardTitle color="success" className="ion-text-center">
                Cadastro de informações
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <IonList lines="none">
                <IonItem>
                  <IonInput label="Nome" labelPlacement="floating" type="text" placeholder="Seu nome" />
                </IonItem>
                <IonItem>
                  <IonInput label="E-mail" labelPlacement="floating" type="email" placeholder="seu@email.com" />
                </IonItem>
                <IonItem>
                  <IonInput label="Senha" labelPlacement="floating" type="password" placeholder="Sua senha" />
                </IonItem>
                <IonItem>
                  <IonInput label="Confirme sua senha" labelPlacement="floating" type="password" placeholder="Repita a senha" />
                </IonItem>
                <IonItem>
                  <IonInput label="Telefone" labelPlacement="floating" type="tel" placeholder="(00) 00000-0000" />
                </IonItem>
              </IonList>

              <IonButton expand="block" color="success">
                Confirma
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
