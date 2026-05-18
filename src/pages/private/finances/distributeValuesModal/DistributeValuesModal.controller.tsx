import { FormEvent, useEffect, useMemo, useState } from "react";

const DISTRIBUTE_VALUES_MODAL_OPEN_EVENT =
  "finances:distribute-values-modal:open";

type TDistributionKey = "reserve" | "goals" | "leisure";
type TDistributionMode = "free" | "equal";

export type TDistributionItem = {
  key: TDistributionKey;
  title: string;
  hint: string;
  percent: number;
  amount?: string;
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
  const [distributionMode, setDistributionMode] =
    useState<TDistributionMode>("free");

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

  const amountNumber = useMemo(() => {
    const parsedAmount = Number(amount.replace(/\./g, "").replace(",", "."));
    return Number.isFinite(parsedAmount) ? parsedAmount : 0;
  }, [amount]);

  const distributedItems = useMemo(
    () =>
      items.map((item) => ({
        ...item,
        amount: ((amountNumber * item.percent) / 100).toFixed(2),
      })),
    [amountNumber, items]
  );

  const onChangePercent = (key: TDistributionKey, value: string) => {
    const percent = Number(value);
    setDistributionMode("free");

    setItems((currentItems) =>
      currentItems.map((item) =>
        item.key === key
          ? { ...item, percent: Number.isFinite(percent) ? percent : 0 }
          : item
      )
    );
  };

  const onChangeDistributionMode = (mode: TDistributionMode) => {
    setDistributionMode(mode);

    if (mode === "equal") {
      const equalPercent = Number((100 / items.length).toFixed(2));
      const lastPercent = Number((100 - equalPercent * (items.length - 1)).toFixed(2));

      setItems((currentItems) =>
        currentItems.map((item, index) => ({
          ...item,
          percent: index === currentItems.length - 1 ? lastPercent : equalPercent,
        }))
      );
    }
  };

  const onClose = () => {
    setAmount("3310");
    setItems(initialDistribution);
    setDistributionMode("free");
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
    items: distributedItems,
    distributionMode,
    totalPercent,
    onChangePercent,
    onChangeDistributionMode,
    onClose,
    onSubmit,
  };
};
