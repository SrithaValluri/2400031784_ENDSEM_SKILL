import React from "react";
import Button from "./Button";
import Input from "./Input";
import Card from "./Card";

const HomePage = () => {
  return (
    <div>
      <h2>Home Page</h2>

      <Card title="Welcome Card" bg="#e0f7fa">
        <p>This is a reusable card component.</p>
        <Button text="Submit" bg="green" color="white" />
      </Card>

      <Input placeholder="Enter your name" />
      <Button text="Submit" bg="purple" />
    </div>
  );
};

export default HomePage;