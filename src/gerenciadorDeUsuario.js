/*
Pré-requisitos:
Declare um vetor contendo informações sobre usuários de um site, 
contendo as propriedades: id, nome, email, senha e expirado 
(boleano, pode ser true ou false). Adicione ao menos um dos 
usuarios como expirado sendo true.

*/

import { error } from "node:console";

const login = [
    {
        id: 1,
        nome: 'Pedro Antunes',
        email:'pa@gmail.com',
        senha: 123456,
        expirado: true
    },
    {
        id: 2,
        nome: 'Marta da Silva',
        email:'martasilva@gmail.com',
        senha: 654321,
        expirado: false
    },
    {
        id: 3,
        nome: 'Mirian Fernandes',
        email:'mifernandes@gmail.com',
        senha: 123465,
        expirado: false
    },
    {
        id: 4,
        nome: 'Rodrigo Santana',
        email:'santanarodrigo@gmail.com',
        senha: 123123,
        expirado: true
    }

];

/*Desafio:
Construa uma função de para realizar login. Quem usar a função deverá receber uma mensagem dizendo 
que o login foi realizado com sucesso caso exista um usuário com email e senha iguais aos informados. 
A função deve dizer que as credenciais expiraram caso expirado for true. A função também tem que dizer 
que as credenciais estão incorretas caso o email não exista ou a senha esteja incorreta para aquele 
email.*/

export function realizarLogin (email, senha){
   
    for (let i = 0; i < login.length; i++){
        
        if (login[i].email == email && login[i].expirado == true){
            throw new Error("Credencial expirada!");
        }
        else if (login[i].email == email && login[i].senha != senha){
            throw new Error( 'Senha incorreta para o usuário encontrado!');

        } else if(login[i].email == email && login[i].senha == senha && login[i].expirado == false){
            return 'login foi realizado com sucesso!';
        } 
                
    }       
     throw new Error('Usuário não encontrado');        
 }  
    

   
    
