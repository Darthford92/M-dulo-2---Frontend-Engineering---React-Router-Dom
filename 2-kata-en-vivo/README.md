# Kata en Vivo — Página 404: "Not Found" 🚧

> ⏱️ **Tiempo estimado:** 15 minutos  
> 🎯 **Objetivo:** Agregar una ruta comodín que capture cualquier URL desconocida y muestre una pantalla de error personalizada.

---

## ¿Qué vamos a construir?

Cuando un usuario escribe una URL que no existe en tu app (por ejemplo `/asdfgh` o `/pagina-inventada`), en vez de ver una pantalla en blanco o un error feo del navegador, vamos a mostrar un componente propio con un mensaje claro de "Página no encontrada".

---

## Paso 1 — Creá el componente `<NotFound>`

En tu archivo `App.jsx`, **antes** del componente `App`, agregá el siguiente componente nuevo:

```jsx
function NotFound() {
  return (
    <div className="text-center px-8 py-24">
      <h1 className="text-9xl font-black text-violet-600 leading-none">404</h1>
      <h2 className="text-3xl font-bold text-gray-900 mt-4">
        Página no encontrada
      </h2>
      <p className="text-slate-500 text-lg mt-2">
        La URL que buscás no existe en esta aplicación.
      </p>
      <Link
        to="/"
        className="inline-block mt-6 px-6 py-3 bg-violet-600 text-white rounded-lg font-bold hover:bg-violet-700 transition-colors"
      >
        ← Volver al inicio
      </Link>
    </div>
  );
}
```

> 💡 **Tip:** Fijate que el `<Link to="/">` dentro del componente funciona perfecto porque toda la app sigue estando dentro del `<BrowserRouter>`.

---

## Paso 2 — Registrá la ruta comodín en tu `App`

Abrí el componente `App` y agregá una nueva `<Route>` al **final** de tu bloque `<Routes>`. Esta es la ruta comodín y **siempre debe ir última**:

```jsx
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perfil" element={<Perfil />} />
        <Route path="/usuario/:id" element={<UsuarioDetalle />} />

        {/* ✅ Ruta comodín: captura CUALQUIER URL que no coincidió arriba */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
```

**¿Por qué `path="*"`?**

El asterisco `*` es un **wildcard** (comodín). React Router lo interpreta como "cualquier URL que no haya coincidido con ninguna de las rutas anteriores". Por eso **siempre debe ir al final**: si la pusieras primera, capturaría todas las rutas y nadie llegaría a `/perfil` ni a `/usuario/:id`.

---

## Paso 3 — Probalo en el navegador

1. Asegurate de que tu servidor de desarrollo esté corriendo (`npm run dev`).
2. En la barra de direcciones del navegador, escribí alguna de estas URLs inventadas:
   - `http://localhost:5173/asdfgh`
   - `http://localhost:5173/pagina-que-no-existe`
   - `http://localhost:5173/esto/tampoco/existe`
3. ✅ Deberías ver tu pantalla de error personalizada en lugar de una pantalla en blanco.
4. ✅ El botón "← Volver al inicio" debe llevarte de vuelta a `/` sin recargar la página.

---

## ✅ Checklist de la kata

Antes de dar por terminado el ejercicio, verificá que:

- [ ] El componente `<NotFound>` existe y renderiza el mensaje "Página no encontrada".
- [ ] La `<Route path="*">` está **al final** del bloque `<Routes>`.
- [ ] Al escribir una URL inventada, aparece el componente `<NotFound>`.
- [ ] Las rutas legítimas (`/`, `/perfil`) siguen funcionando correctamente.
- [ ] El botón de volver al inicio usa `<Link>` (no `<a href>`).

---

## 🤔 Preguntas para reflexionar (discutir con el grupo)

1. ¿Qué pasaría si pusieras `<Route path="*">` como la **primera** ruta en vez de la última?
2. ¿Qué diferencia hay entre `path="*"` y `path="/"`?
3. En aplicaciones reales, ¿qué información suele mostrarse en una página 404? (Pensá en Netflix, GitHub, etc.)
