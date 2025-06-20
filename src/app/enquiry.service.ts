import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { LoginResponse } from './auth/auth.model';

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  private baseUrl: string = 'http://localhost:5000/api';
  private enquiryUrl: string = `${this.baseUrl}/enquiries`;
  private contactUrl: string = `${this.baseUrl}/contact`; 
  constructor(private http: HttpClient) {}


  sendContactMessage(data: any): Observable<any> {
    return this.http.post(this.contactUrl, data);
  }


  sendEnquiry(data: any): Observable<any> {
    return this.http.post(this.enquiryUrl, data);
  }

 



  signupUser(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/signup`, data);
  }
 
getAllContacts(): Observable<any[]> {
  return this.http.get<any[]>(this.contactUrl);
}

getAllProperties(): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/properties`);
}

createProperty(data: any): Observable<any> {
  return this.http.post(`${this.baseUrl}/properties`, data);
}
  signup(data: any) {
    return this.http.post(`${this.baseUrl}/auth/signup`, data);
  }
    login(data: any) {
    return this.http.post(`${this.baseUrl}/auth/login`, data);
  }

sendResetLink(email: string): Observable<any> {
  return this.http.post(`${this.baseUrl}/forgot-password`, { email });
}
// forgotPassword(email: { email: string }): Observable<any> {
//   return this.http.post(`${this.baseUrl}/forgot-password`, email);
// }
forgotPassword(email: { email: string }): Observable<any> {
  return this.http.post(`${this.baseUrl}/users/forgot-password`, email);
}


  uploadImage(file: File): Observable<{ imageUrl: string }> {
    const formData = new FormData();
    formData.append('image', file);

    return this.http.post<{ imageUrl: string }>(`${this.baseUrl}/upload-image`, formData);
  }


//   resetPassword(token: string, newPassword: string): Observable<any> {
//   return this.http.put(`${this.baseUrl}/reset-password/${token}`, { newPassword });
// }
resetPassword(token: string, newPassword: string): Observable<any> {
  return this.http.put(`${this.baseUrl}/users/reset-password/${token}`, { password: newPassword });
}





getCurrentUser() {
  const token = localStorage.getItem('token');
  return this.http.get<any>(`${this.baseUrl}/auth/me`, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
}
  deleteProperty(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/properties/${id}`);
  }
// getContactStatsByDate(): Observable<any[]> {
//   return this.http.get<any[]>(`${this.baseUrl}/contact/stats/by-date`);
// }
getEnquiryStatsByDate(): Observable<any[]> {
  return this.http.get<any[]>(`${this.baseUrl}/enquiries/stats/by-date`);
}

}

