import { useState } from "react";
import { Button } from "./components/UI/Button";
import { Card } from "./components/UI/Card";
import { Toast } from "./components/UI/Toast";
import { Input } from "./components/UI/InputField";

function App() {
  const [toast, setToast] = useState(false);
  const [input, setInput] = useState("");
  return (
    <>
      <div className="container mx-auto py-5">
        <Card
          image={`vite.svg`}
          title={`card-image`}
          description={`card-description`}
        >
          <Button
            variant="primary"
            size="md"
            onClick={() => {
              setToast(true);
              setTimeout(() => setToast(false), 2000);
            }}
          >
            add product
          </Button>
        </Card>
        {toast && <Toast type="success" message="Product added successfully" />}
        <div className="mt-5">
          <Input
            label="Product Name"
            placeholder="Product Name"
            value={input}
            required
            error={``}
            success={``}
            onChange={(e) => {
              setInput(e.target.value);
            }}
          />
        </div>
      </div>
    </>
  );
}

export default App;
