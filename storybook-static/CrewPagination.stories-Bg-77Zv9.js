import{j as i}from"./jsx-runtime-D_zvdyIk.js";import{C as o}from"./CrewPagination-BduQH02n.js";import{r as C}from"./iframe-yps7osoa.js";import"./preload-helper-Dp1pzeXC.js";const M={title:"Components/CrewPagination",component:o},e={images:{webp:"",png:""},role:"test",bio:""},l=[{name:"Jenn",...e},{name:"Paul",...e},{name:"Dre",...e},{name:"Arash",...e}],r={render:()=>{const[s,m]=C.useState("Paul"),c=u=>m(u);return i.jsx(o,{crew:l,currentCrewMemberName:s,onClick:c})}};var t,n,a;r.parameters={...r.parameters,docs:{...(t=r.parameters)==null?void 0:t.docs,source:{originalSource:`{
  render: () => {
    const [currentCrewMemberName, setCurrentCrewMemberName] = useState("Paul");
    const onClick = (selectedCrewMember: string) => setCurrentCrewMemberName(selectedCrewMember);
    return <CrewPagination crew={crew} currentCrewMemberName={currentCrewMemberName} onClick={onClick} />;
  }
}`,...(a=(n=r.parameters)==null?void 0:n.docs)==null?void 0:a.source}}};const f=["Default"];export{r as Default,f as __namedExportsOrder,M as default};
