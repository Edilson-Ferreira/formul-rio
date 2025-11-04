import { FormEvent, useState } from "react"
import Button from "../buttom"
import { BlockInputRadio, BlockOne, BlockTwo, Container, ContainerRadio, Contant, Fieldset, Form, InputRadio, InputType, Label, LabelRadio, Legend } from "./style"


function Input(){
    const [newName, setName] = useState('')
    const [newDate, setDate] = useState('')
    const [newCelular, setCelular] = useState('')
    const [newEndereco, setEndereco] = useState('')
    const [newEmail, setEmail] = useState('')
    const [newNaturalidade, setNaturalidade] = useState('')
    const [newTelefone, setTelefone] = useState('')
    const [newCidade, setCidade] = useState('')
    const [newMasculino, setMasculino] = useState('')
    const [newFeminino, setFeminino] = useState('')
    const [newOutros, setOutros] = useState('')
    
    function HlandeSubmit(e: FormEvent){
        e.preventDefault()
        const object = {
          nome: newName,
          date: newDate,  
          calular: newCelular,
          endereco: newEndereco,
          email: newEmail,
          naturalidade: newNaturalidade,
          telefone: newTelefone,
          cidade: newCidade,
          masculino: newMasculino,
          feminino: newFeminino,
          outros: newOutros,
        }
        console.log(object)
        setName('')
        setDate('')
        setCelular('')
        setEndereco('')
        setEmail('')
        setNaturalidade('')
        setTelefone('')
        setCidade('')
        setMasculino('')
        setFeminino('')
        setOutros('')
    }
    return(
    <Form onSubmit={HlandeSubmit}>
    <Contant>
     <BlockOne>
      <Container>
          <Label htmlFor="Nome">Nome Completo</Label>
            <InputType 
                type="text" 
                value={newName}
                onChange={(e) => setName(e.target.value)}
            >
            </InputType>
      </Container>
      <Container>
          <Label htmlFor="Date">Data de Nascimento</Label>
          <InputType 
                type="date"
                value={newDate}
                onChange={(e) => setDate(e.target.value)}
            >
            </InputType>
      </Container>
      <Container>
          <Label htmlFor="celular">Celular</Label>
          <InputType 
                type="number"
                value={newCelular}
                onChange={(e) => setCelular(e.target.value)}
            >
            </InputType>
      </Container>
      <Container>
          <Label htmlFor="endereco">Endereço</Label>
          <InputType 
                type="text"
                value={newEndereco}
                onChange={(e) => setEndereco(e.target.value)}
            >       
            </InputType>
      </Container>
     </BlockOne>

     <BlockTwo>
     <Container>
          <Label htmlFor="email">Email</Label>
          <InputType 
                type="email"
                value={newEmail}
                onChange={(e) => setEmail(e.target.value)}
            >       
            </InputType>
      </Container>
      <Container>
          <Label htmlFor="naturalidade">Naturalidade</Label>
          <InputType 
                type="number"
                value={newNaturalidade}
                onChange={(e) => setNaturalidade(e.target.value)}
            >     
            </InputType>
      </Container>
      <Container>
          <Label htmlFor="telefone">Telefone</Label>
          <InputType 
                type="number"
                value={newTelefone}
                onChange={(e) => setTelefone(e.target.value)}
            > 
            </InputType>
      </Container>
      <Container>
          <Label htmlFor="cidade">Cidade</Label>
          <InputType 
                type="text"
                value={newCidade}
                onChange={(e) => setCidade(e.target.value)}
            >  
            </InputType>
      </Container>
     </BlockTwo>
    </Contant>

    <Fieldset>
  <Legend>Sexo</Legend>
  <ContainerRadio>
    <BlockInputRadio>
      <InputRadio type="radio" name="sexo" value="sexo"   checked={newMasculino === "sexo"} onChange={(e) => setMasculino(e.target.value)} />
      <LabelRadio htmlFor="masculino">Masculino</LabelRadio>
    </BlockInputRadio>

    <BlockInputRadio>
      <InputRadio type="radio" name="sexo" value="sexo" checked={newFeminino === "sexo"} onChange={(e) => setFeminino(e.target.value)} />
      <LabelRadio htmlFor="feminino">Feminino</LabelRadio>
    </BlockInputRadio>

    <BlockInputRadio>
      <InputRadio type="radio" name="sexo" value="sexo" checked={newOutros === "sexo"} onChange={(e) => setOutros(e.target.value)} />
      <LabelRadio htmlFor="outros">Outros</LabelRadio>
    </BlockInputRadio>
  </ContainerRadio>
</Fieldset>
    <Button/>
   </Form>
  )
}
export default Input







