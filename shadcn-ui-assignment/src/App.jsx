import FeedbackForm from "./component/FeedbackForm";
import ImageSlideshow from "./component/ImageSlideshow";
import TodoApp from "./component/TodoApp";

function App() {
  return (
    <div className="min-h-screen bg-gray-100 p-6 space-y-10">
      <FeedbackForm />
      <ImageSlideshow />
      <TodoApp />
    </div>
  );
}

export default App;
