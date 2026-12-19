import {fitParkingLayout} from './parking-fit.js?v=760';
self.onmessage=({data:{layout,site}})=>self.postMessage(fitParkingLayout(layout,site));
