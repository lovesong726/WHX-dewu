/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

function whx_registerState() {
  const whx_name = document.getElementById('whx_registerName').value.trim();
  const whx_phone = document.getElementById('whx_registerPhone').value.trim();
  const whx_password = document.getElementById('whx_registerPassword').value;
  const whx_confirm = document.getElementById('whx_registerConfirm').value;
  const whx_agreed = document.getElementById('whx_registerAgree').checked;

  const whx_validName = /^[\u4e00-\u9fa5A-Za-z0-9_]{2,16}$/.test(whx_name);
  const whx_validPhone = /^1[3-9]\d{9}$/.test(whx_phone);
  const whx_validPassword = whx_password.length >= 6 && whx_password.length <= 20;
  const whx_validConfirm = whx_confirm === whx_password && whx_confirm.length > 0;
  const whx_ready = whx_name.length > 0 && whx_phone.length > 0 && whx_password.length > 0 && whx_confirm.length > 0 && whx_agreed;

  const whx_btn = document.getElementById('whx_registerBtn');
  whx_btn.disabled = !whx_ready;
  whx_btn.classList.toggle('whx_loginBtn--ready', whx_ready);

  return {
    whx_name: whx_name,
    whx_phone: whx_phone,
    whx_password: whx_password,
    whx_confirm: whx_confirm,
    whx_agreed: whx_agreed,
    whx_validName: whx_validName,
    whx_validPhone: whx_validPhone,
    whx_validPassword: whx_validPassword,
    whx_validConfirm: whx_validConfirm,
    whx_ready: whx_ready
  };
}

function whx_registerError(whx_message) {
  const whx_error = document.getElementById('whx_registerError');
  whx_error.textContent = whx_message;
  whx_error.classList.toggle('whx_formError--show', !!whx_message);
}

function whx_bindRegisterEvents() {
  const whx_phone = document.getElementById('whx_registerPhone');
  whx_phone.addEventListener('input', function () {
    whx_phone.value = whx_phone.value.replace(/\D/g, '').slice(0, 11);
    whx_registerError('');
    whx_registerState();
  });

  ['whx_registerName', 'whx_registerPassword', 'whx_registerConfirm'].forEach(function (whx_id) {
    document.getElementById(whx_id).addEventListener('input', function () {
      whx_registerError('');
      whx_registerState();
    });
  });

  document.getElementById('whx_registerAgree').addEventListener('change', whx_registerState);

  document.getElementById('whx_registerEye').addEventListener('click', function () {
    const whx_passwordInput = document.getElementById('whx_registerPassword');
    const whx_isHidden = whx_passwordInput.type === 'password';
    whx_passwordInput.type = whx_isHidden ? 'text' : 'password';
    this.textContent = whx_isHidden ? '隐藏' : '显示';
  });

  document.getElementById('whx_registerForm').addEventListener('submit', async function (whx_event) {
    whx_event.preventDefault();
    const whx_state = whx_registerState();

    if (!whx_state.whx_validName) {
      whx_registerError('昵称需为 2-16 位中文、字母、数字或下划线');
      document.getElementById('whx_registerName').focus();
      return;
    }
    if (!whx_state.whx_validPhone) {
      whx_registerError('请输入正确的 11 位手机号');
      document.getElementById('whx_registerPhone').focus();
      return;
    }
    if (!whx_state.whx_validPassword) {
      whx_registerError('密码长度需为 6-20 位');
      document.getElementById('whx_registerPassword').focus();
      return;
    }
    if (!whx_state.whx_validConfirm) {
      whx_registerError('两次输入的密码不一致');
      document.getElementById('whx_registerConfirm').focus();
      return;
    }
    if (!whx_state.whx_agreed) {
      whx_toast('请先阅读并同意相关协议');
      return;
    }

    const whx_btn = document.getElementById('whx_registerBtn');
    whx_btn.disabled = true;
    whx_btn.textContent = '注册中…';

    try {
      const whx_data = await whx_apiPost('/register', {
        name: whx_state.whx_name,
        phone: whx_state.whx_phone,
        password: whx_state.whx_password,
        confirmPassword: whx_state.whx_confirm
      });
      whx_storageSet('whx_userToken', whx_data.whx_token);
      whx_storageSet('whx_user', whx_data.whx_user);
      console.log('注册成功：', whx_data.whx_user);
      whx_toast('注册成功，已自动登录');
      setTimeout(function () {
        window.location.href = 'mine.html';
      }, 700);
    } catch (whx_error) {
      console.error('注册失败：', whx_error);
      whx_registerError(whx_error.message);
      whx_toast(whx_error.message);
      whx_btn.disabled = false;
      whx_btn.textContent = '注册并登录';
    }
  });

  document.getElementById('whx_registerHelp').addEventListener('click', function () {
    whx_toast('注册遇到问题请联系在线客服');
  });
}

document.addEventListener('DOMContentLoaded', function () {
  whx_bindRegisterEvents();
  whx_registerState();
});
