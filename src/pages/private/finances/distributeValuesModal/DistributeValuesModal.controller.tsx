import { FormEvent, useEffect, useMemo, useState } from "react";

const DISTRIBUTE_VALUES_MODAL_OPEN_EVENT =
  "finances:distribute-values-modal:open";

type TDistributionKey = "reserve" | "goals" | "leisure";

export type TDistributionItem = {
  key: TDistributionKey;
  title: string;
  hint: string;
  percent: number;
};

const initialDistribution: TDistributionItem[] = [
  {
    key: "reserve",
    title: "Reserva",
    hint: "Valor separado para seguranca",
    percent: 50,
  },
  {
    key: "goals",
    title: "Metas",
    hint: "Dinheiro enviado para objetivos",
    percent: 30,
  },
  {
    key: "leisure",
    title: "Lazer",
    hint: "Uso livre e recompensas",
    percent: 20,
  },
];

export const openDistributeValuesModal = () => {
  window.dispatchEvent(new Event(DISTRIBUTE_VALUES_MODAL_OPEN_EVENT));
};

export const useDistributeValuesModalController = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState("3310");
  const [items, setItems] = useState<TDistributionItem[]>(initialDistribution);

  useEffect(() => {
    const handleOpen = () => {
      setIsOpen(true);
    };

    window.addEventListener(DISTRIBUTE_VALUES_MODAL_OPEN_EVENT, handleOpen);
    return () =>
      window.removeEventListener(DISTRIBUTE_VALUES_MODAL_OPEN_EVENT, handleOpen);
  }, []);

  const totalPercent = useMemo(
    () => items.reduce((total, item) => total + item.percent, 0),
    [items]
  );

  const onChangePercent = (key: TDistributionKey, value: string) => {
    const percent = Number(value);

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key
          ? { ...item, percent: Number.isFinite(percent) ? percent : 0 }
          : item
      )
    );
  };

  const onClose = () => {
    setAmount("3310");
    setItems(initialDistribution);
    setIsOpen(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onClose();
  };

  return {
    isOpen,
    amount,
    setAmount,
    items,
    totalPercent,
    onChangePercent,
    onClose,
    onSubmit,
  };
};
