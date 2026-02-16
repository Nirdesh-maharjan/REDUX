// app/page.tsx
import Counter from './components/Counter';
import TodoList from './components/Todolist';


export default function Home() {
  return (
    <main className="container">
      <h1 className="title">Redux Toolkit Complete Example</h1>
      
      <section className="section">
        <Counter />
      </section>

      <hr className="divider" />

      <section className="section">
        <TodoList />
      </section>

      <footer className="footer">
        <p>This example demonstrates all Redux concepts:</p>
        <ul>
          <li>✓ Multiple slices (counter & todos)</li>
          <li>✓ Actions with and without payload</li>
          <li>✓ Reducers with immutable updates</li>
          <li>✓ TypeScript types and interfaces</li>
          <li>✓ Custom typed hooks</li>
          <li>✓ Next.js provider setup</li>
          <li>✓ Local storage persistence</li>
          <li>✓ Filtered selectors</li>
          <li>✓ Complete CRUD operations</li>
        </ul>
      </footer>
    </main>
  );
}