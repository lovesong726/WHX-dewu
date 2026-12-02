/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

function whx_checkLoginReady() {
  const whx_phone = document.getElementById('whx_phoneInput').value.trim();
  const whx_agreed = document.getElementById('whx_agreeCheckbox').checked;
  const whx_validPhone = /^1[3-9]\d{9}$/.test(whx_phone);
  const whx_btn = document.getElementById('whx_loginBtn');

  whx_btn.disabled = !(whx_validPhone && whx_agreed);
  whx_btn.classList.toggle('whx_loginBtn--ready', whx_validPhone && whx_agreed);

  return { whx_validPhone: whx_validPhone, whx_agreed: whx_agreed, whx_phone: whx_phone };
}

function whx_showFormError(whx_message) {
  const whx_error = document.getElementById('whx_formError');
  const whx_phoneRow = document.getElementById('whx_phoneRow');
  whx_error.textContent = whx_message;
  whx_error.classList.toggle('whx_formError--show', !!whx_message);
  whx_phoneRow.classList.toggle('whx_phoneRow--error', !!whx_message);
}

function whx_bindLoginEvents() {
  const whx_input = document.getElementById('whx_phoneInput');
  const whx_row = document.getElementById('whx_phoneRow');

  whx_input.addEventListener('input', function () {
    whx_input.value = whx_input.value.replace(/\D/g, '').slice(0, 11);
    whx_showFormError('');
    whx_checkLoginReady();
  });

  whx_input.addEventListener('focus', function () {
    whx_row.classList.add('whx_phoneRow--focus');
  });

  whx_input.addEventListener('blur', function () {
    whx_row.classList.remove('whx_phoneRow--focus');
  });

  document.getElementById('whx_agreeCheckbox').addEventListener('change', function () {
    whx_checkLoginReady();
  });

  document.getElementById('whx_loginForm').addEventListener('submit', async function (whx_event) {
    whx_event.preventDefault();
    const whx_state = whx_checkLoginReady();

    if (!whx_state.whx_phone) {
      whx_showFormError('请输入手机号');
      whx_input.focus();
      return;
    }

    if (!whx_state.whx_validPhone) {
      whx_showFormError('请输入正确的 11 位手机号');
      whx_input.focus();
      return;
    }

    if (!whx_state.whx_agreed) {
      whx_toast('请先阅读并同意相关协议');
      return;
    }

    try {
      const whx_data = await whx_apiPost('/login', { phone: whx_state.whx_phone });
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
    }
  });

  document.getElementById('whx_loginClose').addEventListener('click', function () {
    window.location.href = 'home.html';
  });

  document.getElementById('whx_loginHelp').addEventListener('click', function () {
    whx_toast('如遇登录问题，请联系在线客服');
  });

  document.getElementById('whx_passwordLogin').addEventListener('click', function () {
    whx_toast('密码登录功能即将上线，请使用手机号登录');
  });

  document.getElementById('whx_phoneHelp').addEventListener('click', function () {
    whx_toast('可通过在线客服更换绑定手机号');
  });

  document.querySelectorAll('[data-whx-login]').forEach(function (whx_btn) {
    whx_btn.addEventListener('click', function () {
      whx_toast(whx_btn.getAttribute('data-whx-login') + '登录暂未开放，请使用手机号登录');
    });
  });
}

document.addEventListener('DOMContentLoaded', function () {
  const whx_user = whx_storageGet('whx_user', null);
  if (whx_user && whx_user.whx_phone) {
    document.getElementById('whx_phoneInput').value = whx_user.whx_phone;
    document.getElementById('whx_agreeCheckbox').checked = true;
  }
  whx_bindLoginEvents();
  whx_checkLoginReady();
});
