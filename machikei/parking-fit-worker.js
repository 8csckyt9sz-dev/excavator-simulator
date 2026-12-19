import {fitParkingLayout} from './parking-fit.js?v=767';
self.onmessage=({data:{layout,site}})=>self.postMessage(fitParkingLayout(layout,site));
