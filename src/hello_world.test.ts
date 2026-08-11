import { hello } from "./hello_world";

describe("função hello", () => {
  it("deve retornar hello world quando nenhum parâmetro é passado", () => {
    expect(hello()).toBe("Hello world!");
  });
});