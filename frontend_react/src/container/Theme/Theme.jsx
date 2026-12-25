import React,{useState} from "react";
import './Theme.scss';

import styled,{ThemeProvider} from "styled-components";
import {lightTheme,darkTheme,GlobalStyles} from "./Themes.js";


const StyledApp = styled.div`
  color: ${(props) => props.theme.fontColor};
`;
const Theme = () => {
    const [theme, setTheme] = useState("light");
    const themeToggler = ()=>{
        theme === "light" ? setTheme("dark"):setTheme("light");
    };
    
    return (
        <>
            <ThemeProvider theme={theme === 'light'?lightTheme:darkTheme}>
                <GlobalStyles/>
                <StyledApp >
                <label class="switch" onClick={()=>themeToggler()}>
                    <input type="checkbox" />
                       <span class="slider round" ></span>
                </label>
                 

                </StyledApp>
            </ThemeProvider>

        </>
    )




}

export default Theme;