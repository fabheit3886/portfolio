# Fábio Heitor · Portfólio

Abra index.html diretamente ou use um servidor estático na raiz do projeto.
As fontes e a folha de estilos compilada estão incluídas.

## Desenvolvimento

Com Node.js 22 ou superior, execute `npm ci` e depois `npm run build`.
O Tailwind CSS 4 e o daisyUI 5 compilam assets/css/input.css em assets/css/style.css.
Recompile ao editar as classes no HTML ou JS. Para acompanhar alterações, use `npm run build -- --watch`.

O projeto inicial fica no HTML para aparecer mesmo sem JavaScript.
Os demais estão em assets/js/script.js. Os campos demo e repo são opcionais.
As fotos já incluem as molduras. O recorte de assets/img/bg.png é aplicado pelos pseudoelementos em input.css.
