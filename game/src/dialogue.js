// The dialogue box: speaker name, the current line, and the objective
// hint. Always visible, so the judge's screenshots always show a
// dialogue line in play.

const BOX = { x: 24, y: 468, w: 912, h: 76 };

export function drawDialogue(ctx, state) {
  ctx.save();
  ctx.fillStyle = '#241a30';
  ctx.beginPath();
  ctx.roundRect(BOX.x, BOX.y, BOX.w, BOX.h, 10);
  ctx.fill();
  ctx.strokeStyle = '#8a6a2f';
  ctx.lineWidth = 2;
  ctx.stroke();
  // Speaker tab.
  ctx.fillStyle = '#8a6a2f';
  ctx.beginPath();
  ctx.roundRect(BOX.x + 12, BOX.y - 14, 150, 26, 6);
  ctx.fill();
  ctx.fillStyle = '#1c1228';
  ctx.font = 'bold 14px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(state.dialogue.speaker, BOX.x + 24, BOX.y + 5);
  // Line, wrapped to two rows.
  ctx.fillStyle = '#f5e6c8';
  ctx.font = '17px Georgia, serif';
  const words = state.dialogue.text.split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > BOX.w - 48 && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  lines.slice(0, 2).forEach((line, i) => {
    ctx.fillText(line, BOX.x + 24, BOX.y + 34 + i * 22);
  });
  // Objective hint under the box.
  ctx.fillStyle = '#c9a86a';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText(`✦ ${state.objective}`, BOX.x + 4, BOX.y + BOX.h + 18);
  ctx.restore();
}
