/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

function whx_checkLoginReady() {
  const whx_phone = document.getElementById('whx_phoneInput').value.trim();
  const whx_password = document.getElementById('whx_passwordInput').value;
  const whx_agreed = document.getElementById('whx_agreeCheckbox').checked;
  const whx_validPhone = /^1[3-9]\d{9}$/.test(whx_phone);
  const whx_validPassword = whx_password.length >= 6 && whx_password.length <= 20;
  const whx_btn = document.getElementById('whx_loginBtn');

  whx_btn.disabled = !(whx_validPhone && whx_validPassword && whx_agreed);
  whx_btn.classList.toggle('whx_loginBtn--ready', whx_validPhone && whx_validPassword && whx_agreed);

  return {
    whx_validPhone: whx_validPhone,
    whx_validPassword: whx_validPassword,
    whx_agreed: whx_agreed,
    whx_phone: whx_phone,
    whx_password: whx_password
  };
}

function whx_showFormError(whx_message) {
  const whx_error = document.getElementById('whx_formError');
  whx_error.textContent = whx_message;
  whx_error.classList.toggle('whx_formError--show', !!whx_message);
  document.getElementById('whx_phoneRow').classList.toggle('whx_phoneRow--error', !!whx_message);
  document.getElementById('whx_passwordRow').classList.toggle('whx_phoneRow--error', !!whx_message);
}

function whx_bindLoginEvents() {
  const whx_phoneInput = document.getElementById('whx_phoneInput');
  const whx_passwordInput = document.getElementById('whx_passwordInput');

  whx_phoneInput.addEventListener('input', function () {
    whx_phoneInput.value = whx_phoneInput.value.replace(/\D/g, '').slice(0, 11);
    whx_showFormError('');
    whx_checkLoginReady();
  });

  whx_passwordInput.addEventListener('input', function () {
    whx_showFormError('');
    whx_checkLoginReady();
  });

  [whx_phoneInput, whx_passwordInput].forEach(function (whx_input) {
    whx_input.addEventListener('focus', function () {
      whx_input.closest('.whx_phoneRow').classList.add('whx_phoneRow--focus');
    });
    whx_input.addEventListener('blur', function () {
      whx_input.closest('.whx_phoneRow').classList.remove('whx_phoneRow--focus');
    });
  });

  document.getElementById('whx_eyeBtn').addEventListener('click', function () {
    const whx_isHidden = whx_passwordInput.type === 'password';
    whx_passwordInput.type = whx_isHidden ? 'text' : 'password';
    this.textContent = whx_isHidden ? '隐藏' : '显示';
  });

  document.getElementById('whx_agreeCheckbox').addEventListener('change', whx_checkLoginReady);

  document.getElementById('whx_loginForm').addEventListener('submit', async function (whx_event) {
    whx_event.preventDefault();
    const whx_state = whx_checkLoginReady();

    if (!whx_state.whx_phone) {
      whx_showFormError('请输入手机号');
      whx_phoneInput.focus();
      return;
    }

    if (!whx_state.whx_validPhone) {
      whx_showFormError('请输入正确的 11 位手机号');
      whx_phoneInput.focus();
      return;
    }

    if (!whx_state.whx_validPassword) {
      whx_showFormError('密码长度需为 6-20 位');
      whx_passwordInput.focus();
      return;
    }

    if (!whx_state.whx_agreed) {
      whx_toast('请先阅读并同意相关协议');
      return;
    }

    const whx_btn = document.getElementById('whx_loginBtn');
    whx_btn.disabled = true;
    whx_btn.textContent = '登录中…';

    try {
      const whx_data = await whx_apiPost('/login', {
        phone: whx_state.whx_phone,
        password: whx_state.whx_password
      });
      whx_storageSet('whx_userToken', whx_data.whx_token);
      whx_storageSet('whx_user', whx_data.whx_user);
      console.log('登录成功：', whx_data.whx_user);
      whx_toast('登录成功');
      setTimeout(function () {
        window.location.href = 'mine.html';
      }, 700);
    } catch (whx_error) {
      console.error('登录失败：', whx_error);
      whx_showFormError(whx_error.message);
      whx_toast(whx_error.message);
      whx_btn.disabled = false;
      whx_btn.textContent = '登 录';
    }
  });

  document.getElementById('whx_loginClose').addEventListener('click', function () {
    window.location.href = 'home.html';
  });

  document.getElementById('whx_loginHelp').addEventListener('click', function () {
    whx_toast('如遇登录问题，请联系在线客服');
  });

  document.getElementById('whx_forgotPassword').addEventListener('click', function () {
    whx_toast('请通过在线客服重置密码');
  });

  document.querySelectorAll('[data-whx-login]').forEach(function (whx_btn) {
    whx_btn.addEventListener('click', function () {
      whx_toast(whx_btn.getAttribute('data-whx-login') + '登录暂未开放，请使用手机号密码登录');
    });
  });
}

document.addEventListener('DOMContentLoaded', async function () {
  const whx_user = whx_storageGet('whx_user', null);
  const whx_token = whx_storageGet('whx_userToken', '');

  if (whx_user && whx_user.whx_phone) {
    document.getElementById('whx_phoneInput').value = whx_user.whx_phone;
    document.getElementById('whx_agreeCheckbox').checked = true;
  }

  whx_bindLoginEvents();
  whx_checkLoginReady();

  if (whx_token) {
    try {
      const whx_profile = await whx_apiAuthGet('/auth/profile');
      whx_storageSet('whx_user', whx_profile.whx_user);
      console.log('登录状态有效：', whx_profile.whx_user);
      window.location.href = 'mine.html';
    } catch (whx_error) {
      console.warn('登录状态已失效：', whx_error.message);
      localStorage.removeItem('whx_userToken');
    }
  }
});
