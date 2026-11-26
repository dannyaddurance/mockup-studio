(function (MS) {
  'use strict';

  function drawText(ctx, text, x, y, width, lineHeight) {
    let line = '';
    for (const word of text.trim().split(/\s+/).filter(Boolean)) {
      const candidate = line ? line + ' ' + word : word;
      if (ctx.measureText(candidate).width <= width) {
        line = candidate;
        continue;
      }
      if (line) {
        ctx.fillText(line, x, y);
        y += lineHeight;
        line = '';
      }
      for (const char of word) {
        if (line && ctx.measureText(line + char).width > width) {
          ctx.fillText(line, x, y);
          y += lineHeight;
          line = '';
        }
        line += char;
      }
    }
    if (line) {
      ctx.fillText(line, x, y);
      y += lineHeight;
    }
    return y;
  }

  function draw(ad) {
    const { canvas, ctx } = MS.util.makeCanvas(720, 1560);
    const left = 32;
    const contentWidth = canvas.width - left * 2;
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(0, 20);

    ctx.fillStyle = '#5f6368';
    ctx.fillRect(40, 100, 34, 4);
    ctx.fillRect(40, 111, 34, 4);
    ctx.fillRect(40, 122, 34, 4);
    ctx.font = 'bold 52px Arial, sans-serif';
    const logo = [['G', '#4285f4'], ['o', '#ea4335'], ['o', '#fbbc05'], ['g', '#4285f4'], ['l', '#34a853'], ['e', '#ea4335']];
    const logoWidth = logo.reduce((width, [letter]) => width + ctx.measureText(letter).width, 0);
    let x = (canvas.width - logoWidth) / 2;
    for (const [letter, color] of logo) {
      ctx.fillStyle = color;
      ctx.fillText(letter, x, 127);
      x += ctx.measureText(letter).width;
    }
    ctx.fillStyle = '#e8eaed';
    ctx.beginPath();
    ctx.arc(669, 109, 29, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.shadowColor = 'rgba(60, 64, 67, 0.18)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#fff';
    MS.util.roundRectPath(ctx, left, 164, contentWidth, 76, 38);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#dadce0';
    ctx.lineWidth = 2;
    MS.util.roundRectPath(ctx, left, 164, contentWidth, 76, 38);
    ctx.stroke();
    ctx.strokeStyle = '#9aa0a6';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(68, 198, 11, 0, Math.PI * 2);
    ctx.moveTo(76, 206);
    ctx.lineTo(85, 215);
    ctx.stroke();
    ctx.lineCap = 'butt';
    ctx.fillStyle = '#e8eaed';
    [35, 145, 300, 455, 610].forEach((tabX, i) => ctx.fillRect(tabX, 277, i === 0 ? 34 : 92, 24));
    ctx.fillStyle = '#9aa0a6';
    ctx.fillRect(37, 315, 30, 3);
    ctx.fillStyle = '#dadce0';
    ctx.fillRect(0, 329, 720, 2);

    ctx.fillStyle = '#202124';
    ctx.font = 'bold 20px Arial, sans-serif';
    ctx.fillText('Gesponsord', left, 369);
    ctx.fillStyle = '#e8f0fe';
    ctx.beginPath();
    ctx.arc(52, 410, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#1a73e8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(52, 410, 12, 0, Math.PI * 2);
    ctx.moveTo(40, 410);
    ctx.lineTo(64, 410);
    ctx.moveTo(52, 398);
    ctx.bezierCurveTo(45, 404, 45, 416, 52, 422);
    ctx.moveTo(52, 398);
    ctx.bezierCurveTo(59, 404, 59, 416, 52, 422);
    ctx.stroke();
    ctx.fillStyle = '#202124';
    ctx.font = '24px Arial, sans-serif';
    let url = ad.url.trim() || 'www.jouwwebsite.nl';
    if (ctx.measureText(url).width > canvas.width - left - 88) {
      const chars = Array.from(url);
      while (chars.length > 1 && ctx.measureText(chars.join('') + '…').width > canvas.width - left - 88) chars.pop();
      url = chars.join('') + '…';
    }
    ctx.fillText(url, 88, 418);

    const headline = [ad.headline1.trim(), ad.headline2.trim()].filter(Boolean).join(' - ') || 'Eerste kop - Tweede kop';
    ctx.fillStyle = '#1a0dab';
    ctx.font = '40px Arial, sans-serif';
    let y = drawText(ctx, headline, left, 480, contentWidth, 49);
    const description = [ad.description1.trim(), ad.description2.trim()].filter(Boolean).join(' ') || 'Hier verschijnt de beschrijving van je advertentie.';
    ctx.fillStyle = '#4d5156';
    ctx.font = '28px Arial, sans-serif';
    y = drawText(ctx, description, left, y - 5, contentWidth, 40) + 10;

    ctx.fillStyle = '#f1f3f4';
    ctx.fillRect(0, y, canvas.width, 16);
    let top = y + 42;
    let result = 0;
    while (top < canvas.height - 20) {
      if (result === 2) {
        ctx.fillStyle = '#202124';
        ctx.font = '36px Arial, sans-serif';
        ctx.fillText('Meer om te vragen', left, top + 28);
        for (let i = 0; i < 3; i++) {
          const row = top + 64 + i * 70;
          ctx.fillStyle = '#e8eaed';
          ctx.fillRect(left, row, 350 + i * 45, 17);
          ctx.strokeStyle = '#5f6368';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.moveTo(654, row + 2);
          ctx.lineTo(664, row + 12);
          ctx.lineTo(674, row + 2);
          ctx.stroke();
          ctx.fillStyle = '#dadce0';
          ctx.fillRect(left, row + 45, contentWidth, 1);
        }
        ctx.fillStyle = '#f1f3f4';
        ctx.fillRect(0, top + 268, canvas.width, 12);
        top += 312;
        if (top >= canvas.height - 20) break;
      }
      ctx.fillStyle = '#e8eaed';
      ctx.beginPath();
      ctx.arc(54, top + 20, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(95, top, 175, 20);
      ctx.fillRect(95, top + 34, 330, 16);
      ctx.fillRect(32, top + 75, 460, 28);
      ctx.fillRect(32, top + 120, 625, 18);
      ctx.fillRect(32, top + 150, 320, 18);
      ctx.fillStyle = '#f1f3f4';
      ctx.fillRect(0, top + 188, canvas.width, 12);
      top += 220;
      result++;
    }
    return canvas;
  }

  MS.googleAds = { draw };
})(window.MS);
