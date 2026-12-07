import{j as s}from"./jsx-runtime-D_zvdyIk.js";import{B as f}from"./Button-xgUCmiUE.js";import{d as v}from"./iframe-yps7osoa.js";import{M as B}from"./index-Cwo9Uvd6.js";import"./preload-helper-Dp1pzeXC.js";const{expect:g,userEvent:O,within:w}=__STORYBOOK_MODULE_TEST__,R=a=>s.jsx(B,{initialEntries:["/"],children:s.jsx(a,{})}),M={title:"Components/Button",component:f,parameters:{layout:"centered"},decorators:[R],tags:["autodocs"],args:{navigateTo:"/home",variant:"circle",children:"Explore"},play:async({canvasElement:a})=>{const r=w(a).getByRole("link");g(r).toBeInTheDocument(),await O.click(r)}},t={globals:{viewport:{value:v.mobile,isRotated:!1}}},e={globals:{viewport:{value:v.tablet,isRotated:!1}}},o={};var n,i,c;t.parameters={...t.parameters,docs:{...(n=t.parameters)==null?void 0:n.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: defaultViewport.mobile,
      isRotated: false
    }
  }
}`,...(c=(i=t.parameters)==null?void 0:i.docs)==null?void 0:c.source}}};var l,p,u;e.parameters={...e.parameters,docs:{...(l=e.parameters)==null?void 0:l.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: defaultViewport.tablet,
      isRotated: false
    }
  }
}`,...(u=(p=e.parameters)==null?void 0:p.docs)==null?void 0:u.source}}};var m,d,b;o.parameters={...o.parameters,docs:{...(m=o.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(b=(d=o.parameters)==null?void 0:d.docs)==null?void 0:b.source}}};const S=["ButtonOnMobile","ButtonOnTablet","ButtonOnDesktop"];export{o as ButtonOnDesktop,t as ButtonOnMobile,e as ButtonOnTablet,S as __namedExportsOrder,M as default};
