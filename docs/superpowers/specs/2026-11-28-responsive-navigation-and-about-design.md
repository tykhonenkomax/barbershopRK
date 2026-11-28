# Responsive Navigation And About Copy

## Goal

Remove the duplicated booking call-to-action, prevent the final navigation items from colliding at intermediate viewport widths, and replace the current About copy with the user-provided text.

## Confirmed Behavior

- Keep the `Записатися` call-to-action in the top navigation.
- Remove the duplicate `Записатися` call-to-action from the hero.
- Preserve the existing booking URL and booking behavior of the navigation call-to-action.
- Preserve the existing button artwork, colors, typography, and other page sections.

## Responsive Navigation

The desktop navigation currently remains active above `1024px`. At `1025px`, its flex items shrink below their text widths: `Залишити відгук` visually enters the booking call-to-action even though their flex boxes only touch. The full desktop navigation has enough natural space only around `1280px` and above.

Use the hamburger navigation through `1280px` by changing the matching Header and Navbar breakpoints from `1024px` to `1280px`. The centered mobile/tablet logo and off-canvas menu must activate at the same breakpoint. Do not solve the collision by shrinking text, hiding navigation links, or allowing the navigation to wrap.

## Hero

Remove the hero booking anchor and shared `Button` component usage. Remove the now-unused `Button` import. Keep the hero heading, description, background, dimensions, and alignment unchanged.

## About Copy

Replace the existing About description with the following nine semantic paragraphs, preserving the wording and punctuation:

1. `Привіт!`
2. `Ми довго думали, що написати в цьому розділі, але зрештою вирішили не вигадувати зайвого.`
3. `З 1997 року ми пройшли довгий шлях. За цей час було багато всього: віскі, реклама, сотні різних ідей, справ і дрібниць. Але досвід навчив нас однієї простої речі: найважливіше в барбершопі — вміти добре стригти.`
4. `Тому наш концепт простий: ми вміємо стригти, цінуємо свою справу і слухаємо тільки правильний саунд.`
5. `Нам подобається, коли люди почуваються вільно, невимушено і просто залишаються собою. Це створює ту саму атмосферу, заради якої хочеться повертатися.`
6. `Ми поважаємо тебе, твій час і твій особистий простір. І, звісно, розраховуємо на взаємну повагу.`
7. `Ми не намагаємося бути наймоднішим, найдивнішим чи найособливішим місцем у місті. Ми просто робимо те, що вміємо найкраще.`
8. `Тож заходь. Пострижися, послухай музику і почувайся як удома.`
9. `Без зайвого пафосу. Просто хороший барбершоп.`

Render the copy inside the existing `about__descr` container as separate `<p>` elements. Add consistent spacing between adjacent paragraphs without changing the existing centered visual style.

Because the copy is longer, change the main About responsive breakpoint from `1024px` to `1280px`. At and below that width, retain the existing single-column treatment with the About image as a subdued background. Keep the existing `600px` and `480px` typography rules.

## Verification

- Add a React Testing Library regression test that renders Header and Hero together and asserts there is exactly one `Записатися` call-to-action, located in the navigation.
- Add an About regression test that verifies all nine paragraphs in their exact order.
- Before the CSS change, reproduce that the hamburger is hidden at `1025px`; after the change, verify it is visible at `432px`, `1025px`, and `1280px`, while the desktop navigation is restored above `1280px`.
- Verify there is no horizontal document overflow at the tested widths.
- Run the complete Jest suite and production build.

## Constraints

Do not change service prices, booking URLs, Redux behavior, dependencies, generated assets, or unrelated sections. Do not remove the navigation review link or alter the desktop layout above the new breakpoint.
