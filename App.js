const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "Sakshi Tomar"),
    React.createElement("h2", {}, " Namaste React"),
  ]),
  React.createElement("div", { id: "child2" }, [
    React.createElement("h1", {}, "Suryanshu Tomar"),
    React.createElement("h2", {}, " Software Developer"),
  ]),
]);
// ReactElement(object) => HTML (Browser Understands)

console.log(parent);

// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "abc" },
//   "Hello World From React!",
// );`

// console.log(heading);// object

const root = ReactDOM.createRoot(document.getElementById("header"));
root.render(parent);
