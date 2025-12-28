import styled from 'styled-components'

export const Header = styled.header`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;

  background-color: rgb(5, 5, 70);
  color: white;

  z-index: 1000;
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
`

export const Container = styled.div`
  max-width: 1280px;
  width: 100%;
  margin: 0 auto;
  padding: 16px 40px;

  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 768px) {
    padding: 16px 20px;
  }
`

export const Brand = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const Logo = styled.img`
  width: 32px;
  height: 32px;
  object-fit: contain;
`

export const Titulo = styled.h1`
  font-size: 22px;
  font-weight: 600;
  color: white;
  margin: 0;
`

export const Nav = styled.nav`
  display: flex;
  align-items: center;

  a {
    color: white;
    text-decoration: none;
    margin-left: 16px;
    font-size: 14px;
    font-weight: 600;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.8;
    }
  }
`
