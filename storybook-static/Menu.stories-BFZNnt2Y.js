import{j as r}from"./jsx-runtime-D_zvdyIk.js";import{M as l}from"./Menu-DZ8u5Uml.js";import{M as u}from"./index-Cwo9Uvd6.js";import"./iframe-yps7osoa.js";import"./preload-helper-Dp1pzeXC.js";import"./proxy-DsjMRdjv.js";const{expect:d,userEvent:f,within:v}=__STORYBOOK_MODULE_TEST__,M=a=>r.jsx(u,{initialEntries:["/"],children:r.jsx(a,{})}),T={title:"Components/NavigationBar/Menu",component:l,parameters:{layout:"centered"},tags:["autodocs"],decorators:[M],play:async({canvasElement:a})=>{const o=v(a).getByRole("link",{name:/crew/i});await d(o).toBeInTheDocument(),await f.click(o)}},e={globals:{viewport:{value:"ipad",isRotated:!1}}},t={};var s,n,c;e.parameters={...e.parameters,docs:{...(s=e.parameters)==null?void 0:s.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: "ipad",
      isRotated: false
    }
  }
}`,...(c=(n=e.parameters)==null?void 0:n.docs)==null?void 0:c.source}}};var i,m,p;t.parameters={...t.parameters,docs:{...(i=t.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(p=(m=t.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};const h=["MenuOnTablet","Default"];export{t as Default,e as MenuOnTablet,h as __namedExportsOrder,T as default};
