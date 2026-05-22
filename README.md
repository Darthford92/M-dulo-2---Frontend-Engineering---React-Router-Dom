# Clase 03 — React Router DOM v6: Navegación en SPAs 🗺️

> **Bootcamp React Intensivo — Módulo 02**

---

## 🧠 ¿Qué vamos a aprender hoy?

1. Qué es una SPA y por qué cambia todo
2. Por qué `<a href>` es el enemigo en React
3. Los tres componentes clave: `<BrowserRouter>`, `<Routes>` y `<Route>`
4. Rutas dinámicas y el hook `useParams`

---

## 1. SPA vs MPA — La gran diferencia

### 🏚️ MPA — Multi-Page Application (la forma clásica)

Cuando usabas HTML + CSS + JavaScript "puro", cada vez que hacías clic en un enlace el navegador hacía lo siguiente:

1. **Enviaba una petición al servidor** pidiendo una página nueva.
2. **El servidor respondía** con un archivo `.html` completamente nuevo.
3. **El navegador borraba TODO lo que tenía** en pantalla.
4. **Renderizaba la página nueva** desde cero.

Esto se llama una **recarga completa de página** (_full page reload_). Cada pantalla es un documento HTML separado que vive en el servidor.

```
Usuario hace clic en "Sobre Nosotros"
        ↓
Navegador → GET /sobre-nosotros → Servidor
        ↓
Servidor responde con sobre-nosotros.html COMPLETO
        ↓
Navegador borra todo y pinta la nueva página
```

**Problemas:**

- Lento: se descarga CSS, JS, fuentes y recursos de nuevo en cada visita.
- El estado se pierde: si tenías el carrito lleno, se borra si recargás.
- Experiencia de usuario brusca: se ve un "parpadeo" o pantalla en blanco entre páginas.

---

### ⚡ SPA — Single Page Application (la forma React)

En una SPA, el navegador **descarga un único archivo HTML** (generalmente `index.html`) junto con todo el JavaScript necesario. A partir de ese momento, **React toma el control completo** de lo que se muestra en pantalla.

Cuando el usuario "navega" a `/perfil`, React no le pide nada al servidor. Simplemente **intercambia los componentes** que están visibles en el DOM. El HTML nunca se recarga.

```
Usuario hace clic en "Perfil"
        ↓
React Router intercepta el clic
        ↓
NO hay petición al servidor (la URL cambia silenciosamente)
        ↓
React desmonta <Home /> y monta <Perfil /> en su lugar
```

**Ventajas:**

- ⚡ **Velocidad**: Solo se descarga el HTML una vez. Los cambios de "página" son instantáneos.
- 💾 **El estado se preserva**: Si el usuario tiene el carrito con 5 items y navega a "Perfil", el carrito sigue ahí.
- 🎨 **Transiciones suaves**: Sin parpadeos. Se puede animar el cambio entre pantallas.

---

### 🔬 El Virtual DOM: el motor detrás de la velocidad

Manipular el DOM real del navegador es caro (lento). React resuelve esto con el **Virtual DOM**, que es una copia en memoria (en JavaScript puro) de toda la estructura del DOM real.

**Cómo funciona:**

1. Cuando el estado cambia, React crea un **nuevo Virtual DOM** con la nueva estructura.
2. Compara el nuevo Virtual DOM con el anterior — este proceso se llama **diffing** o **reconciliación**.
3. Calcula **cuál es el cambio mínimo necesario** en el DOM real.
4. Aplica **solo ese cambio puntual** al navegador.

```
Estado anterior:         Estado nuevo:
<ul>                     <ul>
  <li>Manzana</li>         <li>Manzana</li>
  <li>Banana</li>          <li>Banana</li>
</ul>                      <li>Naranja</li>  ← solo esto es nuevo
                         </ul>
```

En vez de re-renderizar toda la lista, React solo inserta el nuevo `<li>Naranja</li>`. Esto es lo que hace a las SPAs tan rápidas.

---

## 2. `<a href>` — El enemigo en React ☠️

Cuando ponés un link HTML clásico en tu componente:

```jsx
// ❌ NUNCA hagas esto en React
<a href="/perfil">Ir a Perfil</a>
```

Lo que sucede es **exactamente lo mismo que en una MPA**:

1. El navegador envía una petición HTTP a `/perfil`.
2. El servidor (o Vite en desarrollo) responde con... `index.html`.
3. El navegador **borra todo el estado de React** y reinicia la aplicación desde cero.

**Consecuencias concretas:**

- Cualquier variable de estado (`useState`) se resetea a su valor inicial.
- El carrito de compras se vacía.
- El usuario pierde el scroll de la página.
- La app tarda más en cargar porque tiene que "arrancar" de nuevo.

### ✅ La solución: el componente `<Link>`

React Router DOM nos provee el componente `<Link>`, que se ve como un `<a>` en el HTML final, pero intercepta el clic y **le dice a React Router que cambie la vista sin recargar la página**:

```jsx
import { Link } from "react-router-dom";

// ✅ Correcto: usa <Link> para navegar dentro de la app
<Link to="/perfil">Ir a Perfil</Link>;
```

**Internamente**, `<Link>` hace lo siguiente:

1. Escucha el evento `click`.
2. Llama a `event.preventDefault()` para cancelar la navegación nativa del navegador.
3. Usa la **History API** del navegador (`window.history.pushState`) para cambiar la URL en la barra de dirección **sin recargar**.
4. Notifica a React Router que la URL cambió y este monta el componente correcto.

> **Regla de oro:** Usá `<Link>` para navegación interna dentro de tu app. Usá `<a href>` solo para links a sitios externos (ej. `<a href="https://google.com">`).

---

## 3. Los tres componentes base de React Router

### 3.1 `<BrowserRouter>`

Es el **proveedor** o contenedor raíz. Debe envolver toda tu aplicación (o la parte que usa routing). Internamente usa la **History API** del navegador para sincronizar la UI con la URL.

```jsx
import { BrowserRouter } from "react-router-dom";

// main.jsx
ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
);
```

> Solo debe haber **uno** por aplicación. Generalmente se coloca en `main.jsx`.

---

### 3.2 `<Routes>`

Es el contenedor de todas tus rutas. Cuando la URL cambia, `<Routes>` mira **cuál de sus hijos `<Route>` coincide** con la URL actual y renderiza ese componente. Es el "árbitro" que decide qué se muestra.

```jsx
import { Routes, Route } from "react-router-dom";

<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/perfil" element={<Perfil />} />
</Routes>;
```

> Solo se renderiza **uno** de los `<Route>` a la vez: el que coincide con la URL.

---

### 3.3 `<Route>`

Define la relación entre **una URL** y **un componente**. Tiene dos props fundamentales:

| Prop      | Descripción                                                |
| --------- | ---------------------------------------------------------- |
| `path`    | El patrón de la URL que activa esta ruta (ej. `"/perfil"`) |
| `element` | El componente JSX a renderizar cuando la URL coincide      |

```jsx
// Cuando la URL sea exactamente "/", renderiza <Home />
<Route path="/" element={<Home />} />

// Cuando la URL sea "/perfil", renderiza <Perfil />
<Route path="/perfil" element={<Perfil />} />
```

**¿Dónde va el Navbar?** Si queremos que el Navbar aparezca en **todas** las pantallas, lo ponemos **fuera** del `<Routes>`:

```jsx
function App() {
  return (
    <BrowserRouter>
      <Navbar /> {/* Siempre visible ✅ */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perfil" element={<Perfil />} />
      </Routes>
      <Footer /> {/* Siempre visible ✅ */}
    </BrowserRouter>
  );
}
```

---

## 4. Rutas Dinámicas y el hook `useParams`

### ¿Qué es una ruta dinámica?

Imaginá que tenés un blog con 1000 artículos. No vas a crear una ruta para cada uno:

```jsx
// ❌ Imposible de mantener
<Route path="/post/1" element={<Post1 />} />
<Route path="/post/2" element={<Post2 />} />
// ... hasta 1000
```

La solución son las **rutas dinámicas**: definís un "segmento de ruta" que puede ser cualquier valor, usando los dos puntos `:`:

```jsx
// ✅ Una sola ruta para todos los posts
<Route path="/post/:id" element={<PostDetalle />} />
```

El `:id` es un **parámetro de ruta** (_route param_). Puede llamarse como quieras: `:id`, `:slug`, `:userId`, `:productId`, etc.

Ahora estas URLs coinciden con esa ruta:

- `/post/1` → el parámetro `id` vale `"1"`
- `/post/42` → el parámetro `id` vale `"42"`
- `/post/mi-primer-articulo` → el parámetro `id` vale `"mi-primer-articulo"`

---

### El hook `useParams`

Una vez dentro del componente `<PostDetalle>`, ¿cómo leemos el valor del `:id`? Con el hook `useParams`:

```jsx
import { useParams } from "react-router-dom";

function PostDetalle() {
  const { id } = useParams();
  // Si la URL es /post/42, entonces id === "42"

  return (
    <div>
      <h1>Estás viendo el post con ID: {id}</h1>
    </div>
  );
}
```

`useParams` devuelve un objeto con todos los parámetros dinámicos de la URL actual. Los nombres de las claves coinciden exactamente con los nombres que pusiste después de los `:` en el `path`.

```jsx
// Ruta con múltiples parámetros
<Route path="/categoria/:categoria/post/:id" element={<Post />} />;

// Dentro del componente:
const { categoria, id } = useParams();
// URL /categoria/tecnologia/post/5
// → categoria === "tecnologia"
// → id === "5"
```

> ⚠️ **Importante:** `useParams` siempre devuelve los parámetros como **strings**. Si necesitás un número, hacé la conversión: `const idNumerico = Number(id)`.

---

## 5. Instalación rápida

```bash
# Dentro de tu proyecto Vite/React
npm install react-router-dom
```

---

## 📋 Resumen del día

| Concepto               | ¿Qué hace?                                               |
| ---------------------- | -------------------------------------------------------- |
| **SPA**                | Una sola página HTML, React cambia la vista sin recargar |
| **Virtual DOM**        | Copia en memoria del DOM; React calcula el cambio mínimo |
| `<a href>`             | ❌ Recarga la página y destruye el estado                |
| `<Link to="...">`      | ✅ Navega sin recargar, preserva el estado               |
| `<BrowserRouter>`      | Proveedor raíz; envuelve toda la app                     |
| `<Routes>`             | Contenedor de rutas; renderiza solo la que coincide      |
| `<Route path element>` | Define la relación URL → Componente                      |
| `useParams()`          | Hook que lee los parámetros dinámicos de la URL          |

---

## 🗂️ Estructura de la clase

```
clase-03-react-router/
├── README.md                  ← Estás aquí (teoría)
├── 1-practico-guiado/         ← Live coding con el profe
├── 2-kata-en-vivo/            ← Ejercicio rápido en clase (15 min)
└── 3-proyecto-semanal/        ← Tarea para casa
```
