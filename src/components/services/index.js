/*eslint-disable no-useless-escape*/
/*eslint-disable no-unreachable*/
import axios from 'axios';
import { notification } from 'antd';

const Services = {
  http : (method,url,data,raffData) => {
    url = window.domainPath+'/apis/'+url;
    return axios({method,url,data,
      //Send browser cookies created by php session (withCredentials: true)
      //If you remove this then php session will not be pass to another php page
      withCredentials: true,
    }).then(res => {
      res = res.data;
      //Show raff data in console
      if(raffData){console.log(res);}

      if(res.status){
        res.sessionError = false
        return res;
      }else{
        if(res.sessionError){
          notification['error']({
            message: 'Session Expired',
            description: res.error,
            duration: 5,
          });
          return res;
        }else{
          console.log(res);
          notification['error']({
            message: 'Error: Invalid data',
            description: res.error,
            duration: 5,
          });
        }//End if conition

      }//End if condition
    }).catch(error => {
      console.log(error);
      notification['error']({
        message: 'Error: Could not connect to Host',
        description: 'Please check your internet connection and try again',
        duration: 10,
        style: {width: 450, marginLeft: 335 - 400},
      });
    });

  },//End function



}//End Services

export default Services;
