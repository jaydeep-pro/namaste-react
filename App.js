const parent = React.createElement(
  "div",
  { id: "parent" },
  React.createElement(
    "div",
    { id: "child" },
[React.createElement("h1", { id: "heading" }, "i am a h1 tag"), React.createElement("h2", { id: "heading"}, "i am smaller heading")]
  )
);

//  const heading = React.createElement("h1", {id: "heading"}, "hello from react");
//this object is for giving attributes to your tag

//creating a element is core thing of react
//but creating a root inside dom comes from ReactDom.

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
