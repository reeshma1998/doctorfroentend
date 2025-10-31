import SERVER_URL from "./servralurl";
import commonAPI from "./commonapi";
// register
export  const registerapi=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/register`,reqbody)
}
export  const loginapi=async(reqbody)=>{
    return await commonAPI("POST",`${SERVER_URL}/login`,reqbody)
}
export  const adddoctorapi=async(reqbody,reqheader)=>{
    return await commonAPI("POST",`${SERVER_URL}/adddoctor`,reqbody,reqheader)
}
export const gethomeapi=async()=>{
    return await commonAPI("get",`${SERVER_URL}/gethomedoctor`,"")

}
export const getalldoctorapi=async(reqheader,searchkey)=>{
  return await commonAPI("get",`${SERVER_URL}/getalldoctors?search=${searchkey}`,{},reqheader)
}
export const onedoctoruserapi=async(reqheader)=>{
    return await commonAPI("get",`${SERVER_URL}/get-onedoctor`,{},reqheader)
}
export const updatedoctorapi=async(id,reqbody,reqheader)=>{
      return await commonAPI("put",`${SERVER_URL}/edit/doctor/${id}`,reqbody,reqheader)
  
}
export const deletedoctorapi=async(id,reqheader)=>{
      return await commonAPI("delete",`${SERVER_URL}/delete/project/${id}`,{},reqheader)
  
}
export const profileUpdateapi=async(reqbody,reqheader)=>{
      return await commonAPI("put",`${SERVER_URL}/edit/profile`,reqbody,reqheader)
  
}
export  const appoinmentapi=async(reqbody,reqheader)=>{
    return await commonAPI("POST",`${SERVER_URL}/addapoinment`,reqbody,reqheader)
}
export const getappoinmentbyid = async(id,reqheader) => {
  return await commonAPI('GET',`${SERVER_URL}/getapoinment/${id}`, {}, reqheader);
};
export  const createrazorpayapi=async(reqbody,reqheader)=>{
    return await commonAPI("POST",`${SERVER_URL}/order`,reqbody,reqheader)
}
export const verifysignaturapi=async(id,reqbody,reqheader)=>{
      return await commonAPI("put",`${SERVER_URL}/verify/${id}`,reqbody,reqheader)
  
}
export const getAllAppointmentsapi = async (reqheader) => {
  return await commonAPI('GET', `${SERVER_URL}/allappointment`, {}, reqheader);
};
export const updateAppointmentStatusapi = async (id,reqheader) => {
  return await commonAPI('PUT', `${SERVER_URL}/appointments/${id}`, {}, reqheader);
};
export const getAllAppointmentadminsapi = async (reqheader) => {
  return await commonAPI('GET', `${SERVER_URL}/allappointmentadmin`, {}, reqheader);
};
export const getoneuserappointapi = async(id,reqheader) => {
  return await commonAPI('GET',`${SERVER_URL}/onepatientappointment/${id}`, {}, reqheader);
};
