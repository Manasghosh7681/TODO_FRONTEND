export const RegularExp={
    email:/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/,
    password:/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^a-zA-Z0-9]).{6,}$/
}
export const msg={
    password:'Password length must be 6 character contain Upercase,Lowercase,Number,Symbol',
    email:'Please enter a valid email'
}