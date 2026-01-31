import React from "react";
import Main from "./pages/Main";
import Repo from "./pages/Repositorio";

import { BrowserRouter, Switch, Route } from "react-router-dom";

export default function Routes() {
  return (
    <BrowserRouter>
      <Switch>
        <Route exact path="/" component={Main} />
        <Route exact path="/repositorio/:repo" component={Repo} />
      </Switch>
    </BrowserRouter>
  );
}
