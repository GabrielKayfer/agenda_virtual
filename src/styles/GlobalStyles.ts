import { createGlobalStyle } from 'styled-components'

const EstiloGlobal = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    list-style: none;
    }

    body {
    font-family: Arial, sans-serif;
    padding-top: 90px;
    background-color: #f9f9f9;
    color: #333;
    }
`
export default EstiloGlobal
