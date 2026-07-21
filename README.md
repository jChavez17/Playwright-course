# Playwright Course

Proyecto de práctica de automatización con [Playwright](https://playwright.dev/) sobre [SauceDemo](https://www.saucedemo.com/), un sitio de e-commerce hecho para practicar QA automation.

## Stack

- [Playwright Test](https://playwright.dev/docs/intro) (TypeScript)
- [dotenv](https://github.com/motdotla/dotenv) para manejar variables de entorno por ambiente (dev/qa)
- GitHub Actions para correr la suite en cada push a `main`

## Requisitos

- Node.js 20+

## Instalación

```bash
npm install
npx playwright install --with-deps
```

## Cómo correr los tests

```bash
npm test              # corre toda la suite
npm run test:ui       # modo UI interactivo de Playwright
npm run report        # abre el último reporte HTML generado
```

Por defecto corren contra `dev` (`https://www.saucedemo.com/`). El proyecto soporta otros ambientes vía `NODE_ENV` (carga `.env.<NODE_ENV>` — ver [playwright.config.ts](playwright.config.ts)):

```bash
NODE_ENV=qa npm test
```

> **Nota:** `.env.qa` es un placeholder (`qa.saucedemo.com` no es un dominio real, no resuelve) — queda ahí como ejemplo del patrón multi-ambiente, no como un ambiente funcional. Si tu equipo tiene un ambiente de QA real, actualiza la URL en `.env.qa`.

> **Nota:** `playwright.config.ts` está en `.gitignore` y marcado con `skip-worktree` en git — cada quien puede tener su propia configuración local (por ejemplo `headless: false` para ver el navegador mientras desarrolla) sin que esos cambios se suban por accidente. La versión usada en CI se actualiza aparte cuando hace falta (ver sección CI).

## Estructura del proyecto

```
tests/
  fixtures.ts                    # test.extend con los page objects y utilidades
  pageObjects/
    LoginPage.ts
    InventoryPage.ts
    CartPage.ts
    CheckoutPage.ts
  util/
    auth.setup.ts                 # genera storageState autenticado
    checkout.spec.ts              # flujo completo de compra
    login.spec.ts                 # casos negativos de login
    sorting.spec.ts               # ordenamiento del inventario
    cart.spec.ts                  # agregar/quitar productos del carrito
    checkout-validation.spec.ts   # validación del formulario de checkout
    buggy-users.spec.ts           # usuarios con bugs a propósito (problem_user, performance_glitch_user)
    mocking.spec.ts               # network mocking con page.route()
```

## Fixtures

Los specs no instancian page objects a mano — los piden por nombre gracias a `tests/fixtures.ts`:

```ts
test('mi test', async ({ page, loginPage, inventoryPage }) => {
  await loginPage.loginWithCredentials('standard_user', 'secret_sauce');
  await inventoryPage.addToCart('sauce-labs-backpack');
});
```

También expone `attachScreenshot(nombre)` para adjuntar capturas al reporte HTML en momentos clave de cada test.

## Usuarios de prueba

SauceDemo trae varios usuarios con comportamiento distinto (contraseña `secret_sauce` para todos):

| Usuario                    | Comportamiento                          |
|-----------------------------|------------------------------------------|
| `standard_user`             | Flujo normal                             |
| `locked_out_user`           | Bloqueado, no puede iniciar sesión        |
| `problem_user`               | Bug a propósito: imágenes rotas/repetidas |
| `performance_glitch_user`    | Login artificialmente lento               |

## CI

Cada push a `main` corre la suite completa en GitHub Actions ([.github/workflows/playwright.yml](.github/workflows/playwright.yml)), en headless y con el reporte HTML subido como artifact.
