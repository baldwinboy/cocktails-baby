import BreadcrumbMain from "./components/ui/breadcrumb-main";
import DrinkFilter from "./components/DrinkFilter";
import { Provider } from "react-redux";
import { store } from "./store";
import { Separator } from "@radix-ui/react-select";
import FavouritesDrawer from "./components/FavouritesDrawer";

function App() {
  return (
    <Provider store={store}>
      <div className="m-0 h-full w-full p-0">
        <div className="mx-auto h-full w-full max-w-screen-2xl p-8">
          <div className="mb-4 flex w-full flex-wrap justify-between gap-4">
            <BreadcrumbMain />
            <FavouritesDrawer />
          </div>
          <Separator className="bg-pink-500" />
          <DrinkFilter />
        </div>
      </div>
    </Provider>
  );
}

export default App;
