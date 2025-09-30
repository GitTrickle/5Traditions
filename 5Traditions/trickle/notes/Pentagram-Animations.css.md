body {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100vh;
  margin: 0;
  background: #111;
  padding: 10px;
  box-sizing: border-box;
}

svg {
  display: block;
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  --s: 1s;
}

svg .anim > * {
  animation: StrokeAnim var(--s) linear forwards reverse;
}

svg .anim > *:nth-child(1) {
  transform-origin: center center;
  transform: rotate(-90deg) scaleY(-1);
}
svg .anim > *:nth-child(2) {
  animation-delay: var(--s);
  transform-origin: center center;
  transform: rotate(-90deg);
}
svg .anim > *:nth-child(3) {
  animation-delay: calc(var(--s) * 2);
}

@keyframes StrokeAnim {
  from {stroke-dashoffset: 0;}
}