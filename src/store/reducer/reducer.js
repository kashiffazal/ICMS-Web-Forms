const INITIAL_STATE = {
  showLoginScreen         : false,
  localStorageNameUser    : 's#$cj44',

  brand                     : {
      productName             : 'Innotech-CMS',
      productWebLink          : 'https://innotechcloud.com/yushin-cms',
      productLogo             : '',
      brandName               : 'Innotech Cloud',
      brandWebLink            : 'https://innotechcloud.com/',
      brandWebAbourtUs        : 'https://innotechcloud.com/about-us',
      brandWebContactUs       : 'https://innotechcloud.com/contact-us',
      brandLogo               : 'brand-logo.png',
      brandContactPerName1    : 'Kashif Fazal',
      brandContactPerNumber1  : '0315-2048416',
      brandContactPerName2    : 'Syed Haris-ul-Hassan',
      brandContactPerNumber2  : '0306-0821459',
      brandSupportEmail       : 'support@innotechcloud.com',
      brandInfoEmail          : 'info@innotechcloud.com',
      brandClientService      : 'clientservice@innotechcloud.com',
  },
  client                     : {
      clientCompanyName       : 'Technorama',
      clientCompanyWebLink    : 'http://www.technorama.pk/',
      clientCompanyWebDomain  : 'www.technorama.pk',
      clientCompanyLogo       : 'logo.png',
      customerComplaintFormLink : 'https://sr.technorama.pk',
    
      accentColor1            : '#4a90fe', 
      accentColor2            : '#5db8fd', 
      accentFontColor1        : '#fff',
      accentFontColor2        : '#fff',
      headerGredColor1        : '#3161aa',
      headerGredColor2        : '#2b4c7e',
      appBlock                : false,
      blockTitle              : '',
      blockMsg                : '',
      blockImage              : '',
  }

}

export default (states = INITIAL_STATE, action)=>{
  var res = {...states};
  res[action.type] = action.payload;
  return (res ? res : states);
  // switch(action.type){
  //   case 'name' : return({...states,name : action.payload}); break
  //   case 'broName' : return({...states,broName : action.payload}); break
  //   default: return states;
  // }
}
