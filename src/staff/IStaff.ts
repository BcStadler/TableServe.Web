export class IStaff {
  id?: number;
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  phone: string;
  email: string;
  isManager: boolean;
  isAdmin: boolean;

  constructor(
    firstName = "",
    lastName = "",
    username = "",
    password = "",
    phone = "",
    email = "",
    isManager = false,
    isAdmin = false,
    id?: number,
  ) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.username = username;
    this.password = password;
    this.phone = phone;
    this.email = email;
    this.isManager = isManager;
    this.isAdmin = isAdmin;
  }
}
