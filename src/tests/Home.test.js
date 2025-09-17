import { render, screen } from "@testing-library/react";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import store from "../app/store";
import Home from "../pages/Home";

test("Home renderiza título", () => {
  render(
    <Provider store={store}>
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    </Provider>
  );

  // Ajustar el texto al real
  expect(screen.getByText(/Bienvenido a la App/i)).toBeInTheDocument();
});
