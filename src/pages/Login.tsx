import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonContent,
  IonInput,
  IonItem,
  IonList,
  IonPage,
} from '@ionic/react';
import './Login.css';

const Login: React.FC = () => {
  return (
    <IonPage>
      <IonContent fullscreen>
        <div className="login-container">
          <IonCard className="login-card">
            <IonCardHeader>
              <IonCardTitle color="success" className="ion-text-center">
                App 2
              </IonCardTitle>
            </IonCardHeader>

            <IonCardContent>
              <IonList lines="none">
                <IonItem>
                  <IonInput label="E-mail" labelPlacement="floating" type="email" placeholder="seu@email.com" />
                </IonItem>
                <IonItem>
                  <IonInput label="Senha" labelPlacement="floating" type="password" placeholder="Sua senha" />
                </IonItem>
              </IonList>

              <IonButton expand="block" fill="clear" size="small">
                Esqueci a senha/e-mail
              </IonButton>

              <IonButton expand="block" color="success">
                Login
              </IonButton>

              <IonButton expand="block" fill="clear" routerLink="/register">
                Cadastre-se
              </IonButton>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Login;
