document.getElementById('btn-home').addEventListener('click', function() {
  window.location = 'index.html';
});
document.getElementById('btn-senha').addEventListener('click', function() {
  window.location = 'page2.html';
});

document.getElementById('btn-qrcode').addEventListener('click', function() {
  window.location = 'page3.html';
});

document.getElementById('btn-sn').addEventListener('click', function() {
  window.location = 'page2.html';
});
document.getElementById('btn-qr').addEventListener('click', function() {
  window.location = 'page3.html';
});

function gerarSenha() {
    
    const comprimento = parseInt(document.getElementById('length').value) || 12;
    const usarMaiusculas = document.getElementById('uppercase').checked;
    const usarNumeros = document.getElementById('numbers').checked;
    const usarSimbolos = document.getElementById('symbols').checked;

   
    let caracteres = 'abcdefghijklmnopqrstuvwxyz';
    const maiusculas = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numeros = '0123456789';
    const simbolos = '!@#$%^&*()_+-=[]{}|;:,.<>?';

   
    if (usarMaiusculas) caracteres += maiusculas;
    if (usarNumeros) caracteres += numeros;
    if (usarSimbolos) caracteres += simbolos;

    
    if (caracteres.length === 0) {
        alert('Selecione pelo menos um tipo de caractere!');
        return;
    }

    
    let senha = '';
    for (let i = 0; i < comprimento; i++) {
        const randomIndex = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[randomIndex];
    }

    document.getElementById('password').value = senha;
}

function copiarSenha() {
    const senhaInput = document.getElementById('password');
    senhaInput.select();
    document.execCommand('copy');
    alert('Senha copiada para a área de transferência!');
}


window.onload = gerarSenha;


// QrCode

 function gerarQRCode() {
      const link = document.getElementById('link').value.trim();
      const qrcodeDiv = document.getElementById('qrcode');

      qrcodeDiv.innerHTML = ""; 

      if (!link) {
        alert("Digite um link válido!");
        return;
      }

      
      QRCode.toCanvas(link, { width: 200, margin: 2 }, function (error, canvas) {
        if (error) console.error(error);
        else qrcodeDiv.appendChild(canvas);
      });
    }


