import { realizarLogin } from '../src/gerenciadorDeUsuario.js';
import assert, { Assert } from 'node:assert';

/*
Testes:
Escreva 4 testes: 1) Sucesso, 2) Credencial expirada, 
3) Usuario não encontrado e 4) Senha incorreta para o usuário encontrado.
*/

describe('Testando a gestão de usuários', function(){
    it('Validar se está realizando login com sucesso', function(){

        const emailInformado = 'martasilva@gmail.com';
        const senhaInformada = 654321;
             
        const retornoDaFuncao = realizarLogin(emailInformado, senhaInformada);
        assert.equal(retornoDaFuncao, 'login foi realizado com sucesso!');

    }),
    it('Deve lançar erro se a credencial está expirada', function(){

       const emailInformado = 'santanarodrigo@gmail.com';
       const senhaInformada = 123123;
      
        assert.throws(
                function()
                {realizarLogin(emailInformado, senhaInformada);},
                {message:"Credencial expirada!" }
            )
    }),
    it('Deve lançar erro se o e-mail for existente e a senha incorreta', function(){

       const emailInformado = 'mifernandes@gmail.com';
       const senhaInformada =  111;
   
        assert.throws(
                function()
                {realizarLogin(emailInformado, senhaInformada);},
                {message:"Senha incorreta para o usuário encontrado!" }
            ) 
    }),
    it('Deve lançar erro se o usuário não foi encontrado', function(){

       const emailInformado = 'teste@gmail.com';
       const senhaInformada = 123456;
   
        assert.throws(
                function()
                {realizarLogin(emailInformado, senhaInformada);},
                {message:"Usuário não encontrado" }
            )
    })
   
})