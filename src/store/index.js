import Vue from "vue";
import Vuex from "vuex";
import getters from "./getters";
import user from "./modules/user";
import app from "./modules/app";
import finance from "./modules/finance";

Vue.use(Vuex);

const store = new Vuex.Store({
  modules: {
    app,
    user,
    finance
  },
  getters
});

export default store;
