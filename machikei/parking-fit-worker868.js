import {fitParkingLayout} from './parking-fit.js?v=868';
self.onmessage=({data})=>{try{self.postMessage(fitParkingLayout(data.layout,data.site));}catch(e){self.postMessage({layout:data.layout,count:0,reason:'noFit'});}};
