// src/components/howItWorksSection/index.tsx
import s from './styles.module.scss'
import iconStep1 from '../../assets/wallet.svg'
import iconStep2 from '../../assets/graphic.svg'
import iconStep3 from '../../assets/constructor.svg'
import iconStep4 from '../../assets/Analitics.svg'
import flowMock from '../../assets/m1Main.png'



const HowItWorksSection = () => {
    const steps = [
        {
            icon: iconStep1,
            title: 'Подключите счета',
            text: 'Добавьте брокеров или введите активы вручную.'
        },
        {
            icon: iconStep2,
            title: 'Получите аналитику',
            text: 'Графики доходности и просадок по периодам.'
        },
        {
            icon: iconStep3,
            title: 'Проверьте структуру',
            text: 'Смотрите доли классов активов и валют.'
        },
        {
            icon: iconStep4,
            title: 'Настройте портфель',
            text: 'Решите, что докупить, а что сократить.'
        }
    ]

    return (
        <section className={s.section} aria-labelledby="how-title">
            <div className={s.container}>
                <div className={s.textCol}>
                    <h2 id="how-title" className={s.title}>
                        Как это работает
                    </h2>
                    <p className={s.lead}>
                        Четыре простых шага, чтобы навести порядок в инвестициях
                        и регулярно контролировать портфель.
                    </p>

                    <ol className={s.steps}>
                        {steps.map((step, index) => (
                            <li key={index} className={s.step}>
                                <div className={s.stepIcon}>
                                    <img src={step.icon} alt="" aria-hidden="true" />
                                </div>
                                <div className={s.stepText}>
                                    <span className={s.stepNumber}>Шаг {index + 1}</span>
                                    <h3>{step.title}</h3>
                                    <p>{step.text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>

                <div className={s.mockCol}>
                    {/* СЮДА МОЖНО ПОСТАВИТЬ МОКАП ЭКРАНА "ОФОРМЛЕНИЕ ШАГОВ" */}
                    <div className={s.mockFrame}>
                        <img src={flowMock} alt="Пример интерфейса процесса подключения и анализа" />
                    </div>
                </div>
            </div>
        </section>
    )
}

export { HowItWorksSection }
