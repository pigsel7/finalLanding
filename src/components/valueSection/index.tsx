import s from './styles.module.scss'


import {useState} from 'react'

const ValueSection = () => {
    const [activeProblem, setActiveProblem] = useState(0)

    const problems = [
        { title: 'Разбросанные брокерские счета', desc: 'Консолидация данных с Тинькофф, Сбер, ВТБ и других брокеров в едином интерфейсе.' },
        { title: 'Непонятная реальная доходность', desc: 'Расчёт доходности с учётом дивидендов, комиссий и инфляции по периодам.' },
        { title: 'Сложно оценить риск портфеля', desc: 'Автоматическая оценка волатильности, корреляций и концентрации рисков.' }
    ]

    return (
        <section className={s.section} aria-labelledby="value-title">
            <div className={s.container}>
                <h2 id="value-title" className={s.title}>
                    Основная ценность Invest Forge
                </h2>
                <p className={s.lead}>
                    Все ваши инвестиции собираются в единую панель, где видно реальную доходность, просадки и баланс рисков.
                </p>

                <div className={s.problems}>
                    {problems.map((problem, index) => (
                        <div
                            key={index}
                            className={`${s.problem} ${activeProblem === index ? s.active : ''}`}
                            onClick={() => setActiveProblem(index)}
                        >
                            <h3>{problem.title}</h3>
                            <p className={s.problemDesc}>{problem.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export { ValueSection };