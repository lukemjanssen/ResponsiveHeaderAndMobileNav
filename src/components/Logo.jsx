import './Logo.css';
import logoIcon from '../assets/icons/logo.svg';

export default function Logo() {
    return (
        <a href='/' className='logo' aria-label='StyleNest home'>
            <div className='logo__wrap'>
                <div className='logo__mark'>
                    <img src={logoIcon} alt='StyleNest logo' className='logo__icon' />
                </div>
                <span className='logo__text'>StyleNest</span>
            </div>
        </a>
    );
}