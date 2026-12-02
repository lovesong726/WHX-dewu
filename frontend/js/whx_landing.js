/* 姓名：吴慧贤 | 学号：24002120213 | 时间：2026-12-02 | 大模型：DeepSeek-V4.1-Flash */

/* 导航首页 Canvas 粒子背景动画 */
function whx_initLandingCanvas() {
  const whx_canvas = document.getElementById('whx_landingCanvas');
  const whx_context = whx_canvas.getContext('2d');
  let whx_width = 0;
  let whx_height = 0;
  let whx_dots = [];
  let whx_pointer = { whx_x: -999, whx_y: -999 };

  function whx_resize() {
    const whx_ratio = window.devicePixelRatio || 1;
    whx_width = window.innerWidth;
    whx_height = window.innerHeight;
    whx_canvas.width = whx_width * whx_ratio;
    whx_canvas.height = whx_height * whx_ratio;
    whx_context.setTransform(whx_ratio, 0, 0, whx_ratio, 0, 0);
    whx_createDots();
  }

  function whx_createDots() {
    const whx_total = Math.min(90, Math.max(36, Math.floor(whx_width / 16)));
    whx_dots = [];
    for (let whx_index = 0; whx_index < whx_total; whx_index += 1) {
      whx_dots.push({
        whx_x: Math.random() * whx_width,
        whx_y: Math.random() * whx_height,
        whx_vx: (Math.random() - 0.5) * 0.32,
        whx_vy: (Math.random() - 0.5) * 0.32,
        whx_r: 0.8 + Math.random() * 1.7
      });
    }
  }

  function whx_draw() {
    whx_context.clearRect(0, 0, whx_width, whx_height);

    whx_dots.forEach(function (whx_dot) {
      whx_dot.whx_x += whx_dot.whx_vx;
      whx_dot.whx_y += whx_dot.whx_vy;

      if (whx_dot.whx_x < -20) whx_dot.whx_x = whx_width + 20;
      if (whx_dot.whx_x > whx_width + 20) whx_dot.whx_x = -20;
      if (whx_dot.whx_y < -20) whx_dot.whx_y = whx_height + 20;
      if (whx_dot.whx_y > whx_height + 20) whx_dot.whx_y = -20;

      whx_context.beginPath();
      whx_context.arc(whx_dot.whx_x, whx_dot.whx_y, whx_dot.whx_r, 0, Math.PI * 2);
      whx_context.fillStyle = 'rgba(120, 240, 224, 0.55)';
      whx_context.fill();
    });

    for (let whx_i = 0; whx_i < whx_dots.length; whx_i += 1) {
      for (let whx_j = whx_i + 1; whx_j < whx_dots.length; whx_j += 1) {
        const whx_dx = whx_dots[whx_i].whx_x - whx_dots[whx_j].whx_x;
        const whx_dy = whx_dots[whx_i].whx_y - whx_dots[whx_j].whx_y;
        const whx_distance = Math.sqrt(whx_dx * whx_dx + whx_dy * whx_dy);

        if (whx_distance < 120) {
          whx_context.beginPath();
          whx_context.moveTo(whx_dots[whx_i].whx_x, whx_dots[whx_i].whx_y);
          whx_context.lineTo(whx_dots[whx_j].whx_x, whx_dots[whx_j].whx_y);
          whx_context.strokeStyle = 'rgba(0, 214, 189, ' + (0.16 * (1 - whx_distance / 120)) + ')';
          whx_context.lineWidth = 1;
          whx_context.stroke();
        }
      }

      const whx_pdx = whx_dots[whx_i].whx_x - whx_pointer.whx_x;
      const whx_pdy = whx_dots[whx_i].whx_y - whx_pointer.whx_y;
      const whx_pointerDistance = Math.sqrt(whx_pdx * whx_pdx + whx_pdy * whx_pdy);
      if (whx_pointerDistance < 160) {
        whx_context.beginPath();
        whx_context.moveTo(whx_dots[whx_i].whx_x, whx_dots[whx_i].whx_y);
        whx_context.lineTo(whx_pointer.whx_x, whx_pointer.whx_y);
        whx_context.strokeStyle = 'rgba(120, 240, 224, ' + (0.28 * (1 - whx_pointerDistance / 160)) + ')';
        whx_context.lineWidth = 1;
        whx_context.stroke();
      }
    }

    window.requestAnimationFrame(whx_draw);
  }

  window.addEventListener('resize', whx_resize);
  window.addEventListener('pointermove', function (whx_event) {
    whx_pointer.whx_x = whx_event.clientX;
    whx_pointer.whx_y = whx_event.clientY;
  }, { passive: true });
  window.addEventListener('pointerleave', function () {
    whx_pointer.whx_x = -999;
    whx_pointer.whx_y = -999;
  });

  whx_resize();
  whx_draw();
}

document.addEventListener('DOMContentLoaded', whx_initLandingCanvas);
