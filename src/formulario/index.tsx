import Header from "../header";
import Input from "../input";
import { Block, Container, ContainerWhite } from "./style";

export function Formulario() {
 
  return (
    <Container>
      <Header/>
        <Block>
          <ContainerWhite>
            <Input/>
          </ContainerWhite>
        </Block>
    </Container>
  );
}
export default Formulario