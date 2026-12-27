import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { templates, newCalculator } from '@shared/calculators'
import styles from './Editor.module.css'

export function Editor({ item, save, cancel }) {
  const [draft, setDraft] = useState(item)
  const fields = templates[draft.type].fields
  function edit(key, parameter) {
    const parameters = { ...draft.parameters }
    if (parameter) parameters[key] = parameter
    else delete parameters[key]
    setDraft({ ...draft, parameters })
  }
  function submit(event) {
    event.preventDefault()
    const parameters = {}
    for (const [key, field] of Object.entries(draft.parameters)) {
      parameters[key] = { ...field, value: Number(field.value) }
    }
    save({ ...draft, parameters })
  }
  return (
    <form className={`card ${styles.editor}`} onSubmit={submit}>
      <h2>{item._id ? 'Редактирование' : 'Новый калькулятор'}</h2>
      {!item._id && (
        <label>
          Тип расчёта
          <select value={draft.type} onChange={(event) => setDraft(newCalculator(event.target.value))}>
            {Object.entries(templates).map(([key, template]) => (
              <option key={key} value={key}>
                {template.name}
              </option>
            ))}
          </select>
        </label>
      )}
      <label>
        Название калькулятора
        <input
          required
          maxLength={45}
          value={draft.name}
          onChange={(event) => setDraft({ ...draft, name: event.target.value })}
        />
      </label>
      <p>При удалении поля из формы в расчёте используется фиксированное значение из шаблона.</p>
      {Object.entries(fields).map(([key, field]) => {
        const parameter = draft.parameters[key]
        return (
          <div className="row entry" key={key}>
            <b>{field.label}</b>
            {parameter ? (
              <>
                <label>
                  Подпись
                  <input
                    required
                    maxLength={45}
                    value={parameter.label}
                    onChange={(event) => edit(key, { ...parameter, label: event.target.value })}
                  />
                </label>
                <label>
                  По умолчанию, {field.unit}
                  <input
                    required
                    type="number"
                    step={key === 'years' ? 1 : 0.01}
                    min={field.min}
                    max={field.max}
                    value={parameter.value}
                    onChange={(event) => edit(key, { ...parameter, value: event.target.value })}
                  />
                </label>
                <button
                  type="button"
                  className="danger"
                  aria-label={'Удалить поле ' + field.label}
                  onClick={() => edit(key, null)}
                >
                  <Trash2 />
                </button>
              </>
            ) : (
              <>
                <span>
                  {field.value.toLocaleString('ru-RU')} {field.unit}
                </span>
                <button
                  type="button"
                  onClick={() => edit(key, { label: field.label, value: field.value })}
                >
                  <Plus />
                  Добавить поле
                </button>
              </>
            )}
          </div>
        )
      })}
      <div className="actions">
        <button className="primary">Сохранить</button>
        <button type="button" onClick={cancel}>
          Отмена
        </button>
      </div>
    </form>
  )
}
