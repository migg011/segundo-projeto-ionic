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
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { getRegistrations, saveRegistration, updateRegistration } from '../data/registrationStorage';
import './Register.css';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const editParam = searchParams.get('edit');
  const isEditing = editParam !== null;
  const editIndex = editParam !== null && /^\d+$/.test(editParam) ? Number(editParam) : -1;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) {
      return;
    }

    const registrations = getRegistrations();
    if (editIndex < 0 || editIndex >= registrations.length) {
      navigate('/cadastrados', { replace: true });
      return;
    }

    const registration = registrations[editIndex];
    setName(registration.name);
    setEmail(registration.email);
    setPhone(registration.phone);
    setPassword('');
    setConfirmPassword('');
  }, [isEditing, editIndex, navigate]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setError('Preencha todos os campos.');
      return;
    }

    if (!isEditing && (!password || !confirmPassword)) {
      setError('Preencha todos os campos.');
      return;
    }

    if (password !== confirmPassword) {
      setError('As senhas não conferem.');
      return;
    }

    const registration = { name: name.trim(), email: email.trim(), phone: phone.trim() };

    if (isEditing) {
      updateRegistration(editIndex, registration);
    } else {
      saveRegistration(registration);
    }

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
                {isEditing ? 'Atualizar informações' : 'Cadastro de informações'}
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
                      placeholder={isEditing ? 'Deixe em branco para manter' : 'Sua senha'}
                      value={password}
                      required={!isEditing}
                      onIonInput={(event) => setPassword(event.detail.value ?? '')}
                    />
                  </IonItem>
                  <IonItem>
                    <IonInput
                      label="Confirme sua senha"
                      labelPlacement="floating"
                      type="password"
                      placeholder={isEditing ? 'Deixe em branco para manter' : 'Repita a senha'}
                      value={confirmPassword}
                      required={!isEditing}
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
                  {isEditing ? 'Salvar alterações' : 'Confirma'}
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
