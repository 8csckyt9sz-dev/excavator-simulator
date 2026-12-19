import {fitParkingLayout} from './parking-fit.js?v=761';
self.onmessage=({data:{layout,site}})=>self.postMessage(fitParkingLayout(layout,site));
