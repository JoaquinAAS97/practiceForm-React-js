import Card from './components/Card';
import UserForm from './components/UserFrom';
import Container from './components/Container';
import { useState } from 'react';

import './App.css'


function App() {
  const [usuarios, setUsuarios] = useState([])

  const submit = (usuario) => {
    setUsuarios([
      ...usuarios,
      usuario
    ])
  }


  console.log(usuarios);

  return (
    <Container>
      <Card
        className = "Card"
        title="Formulario de Registro">
        <UserForm submit={submit}/>
      </Card>
      { usuarios.length !== 0 ?
      <Card 
        className="card-users"
        title="Usuarios registrados">
        <ul>
          {usuarios.map(user => (
            <li key={user.email}>{`${user.name} ${user.lastName}: ${user.email}`}</li>
          ))}
        </ul>
      </Card>
    : null}
    </Container>
  );
}

export default App;
