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
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveRegistration } from '../data/registrationStorage';
import './Register.css';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !password || !confirmPassword || !phone.trim()) {
      setError('Preencha todos os campos.');
      return;
    }

    if (password !== confirmPassword) {
      setError('As senhas não conferem.');
      return;
    }

    saveRegistration({ name: name.trim(), email: email.trim(), phone: phone.trim() });
    setError('');
    navigate('/cadastrados');
  };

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
              <form onSubmit={handleSubmit}>
                <IonList lines="none">
                  <IonItem>
                    <IonInput
                      label="Nome"
                      labelPlacement="floating"
                      type="text"
                      placeholder="Seu nome"
                      value={name}
                      required
                      onIonInput={(event) => setName(event.detail.value ?? '')}
                    />
                  </IonItem>
                  <IonItem>
                    <IonInput
                      label="E-mail"
                      labelPlacement="floating"
                      type="email"
                      placeholder="seu@email.com"
                      value={email}
                      required
                      onIonInput={(event) => setEmail(event.detail.value ?? '')}
                    />
                  </IonItem>
                  <IonItem>
                    <IonInput
                      label="Senha"
                      labelPlacement="floating"
                      type="password"
                      placeholder="Sua senha"
                      value={password}
                      required
                      onIonInput={(event) => setPassword(event.detail.value ?? '')}
                    />
                  </IonItem>
                  <IonItem>
                    <IonInput
                      label="Confirme sua senha"
                      labelPlacement="floating"
                      type="password"
                      placeholder="Repita a senha"
                      value={confirmPassword}
                      required
                      onIonInput={(event) => setConfirmPassword(event.detail.value ?? '')}
                    />
                  </IonItem>
                  <IonItem>
                    <IonInput
                      label="Telefone"
                      labelPlacement="floating"
                      type="tel"
                      placeholder="(00) 00000-0000"
                      value={phone}
                      required
                      onIonInput={(event) => setPhone(event.detail.value ?? '')}
                    />
                  </IonItem>
                </IonList>

                {error && <p className="register-error">{error}</p>}

                <IonButton type="submit" expand="block" color="success">
                  Confirma
                </IonButton>
              </form>
            </IonCardContent>
          </IonCard>
        </div>
      </IonContent>
    </IonPage>
  );
};

export default Register;
